import { 
  ProjectSnapshot, 
  Node, 
  Page, 
  Asset, 
  Interaction, 
  SCHEMA_VERSION,
  generateId,
  figmaColorToHex 
} from '@figma2web/core';

// Show the plugin UI
figma.showUI(__html__, { width: 400, height: 600 });

// Handle messages from UI
figma.ui.onmessage = async (msg) => {
  switch (msg.type) {
    case 'extract-design':
      await extractDesign();
      break;
    case 'close':
      figma.closePlugin();
      break;
  }
};

async function extractDesign() {
  try {
    figma.ui.postMessage({ type: 'status', message: 'Starting extraction...' });

    // Get current selection
    const selection = figma.currentPage.selection;
    
    if (selection.length === 0) {
      throw new Error('Please select a frame to extract');
    }
    
    if (selection.length > 1) {
      throw new Error('Please select only one frame to extract');
    }
    
    const selectedNode = selection[0];
    
    if (selectedNode.type !== 'FRAME') {
      throw new Error('Please select a frame (not a group or other element)');
    }

    figma.ui.postMessage({ type: 'status', message: `Extracting frame: ${selectedNode.name}` });

    const snapshot: ProjectSnapshot = {
      schemaVersion: SCHEMA_VERSION,
      id: generateId(),
      name: selectedNode.name || 'Untitled Frame',
      pages: [{
        id: 'main-page',
        name: selectedNode.name,
        route: '/'
      }],
      rootNodesByPage: {
        'main-page': selectedNode.id
      },
      nodes: {},
      assets: {},
      interactions: [],
      breakpoints: [
        { name: 'mobile', minWidth: 375 },
        { name: 'tablet', minWidth: 768 },
        { name: 'desktop', minWidth: 1280 }
      ],
      createdAt: new Date().toISOString()
    };

    // Extract the selected frame and its children
    await extractNode(selectedNode, snapshot);

    // Extract interactions within this frame
    await extractInteractions(snapshot, selectedNode);

    figma.ui.postMessage({ 
      type: 'extraction-complete', 
      data: snapshot 
    });

  } catch (error) {
    figma.ui.postMessage({ 
      type: 'error', 
      message: error instanceof Error ? error.message : 'Unknown error occurred' 
    });
  }
}

async function extractNode(figmaNode: SceneNode, snapshot: ProjectSnapshot): Promise<void> {
  const node: Node = {
    id: figmaNode.id,
    type: mapFigmaNodeType(figmaNode.type),
    name: figmaNode.name,
    children: [],
    layout: await extractLayout(figmaNode),
    style: await extractStyle(figmaNode, snapshot),
    content: await extractContent(figmaNode, snapshot)
  };

  snapshot.nodes[figmaNode.id] = node;

  // Process children
  if ('children' in figmaNode && figmaNode.children) {
    for (const child of figmaNode.children) {
      node.children.push(child.id);
      await extractNode(child, snapshot);
    }
  }
}

function mapFigmaNodeType(figmaType: string): Node['type'] {
  switch (figmaType) {
    case 'FRAME':
      return 'Frame';
    case 'GROUP':
      return 'Group';
    case 'RECTANGLE':
      return 'Rect';
    case 'TEXT':
      return 'Text';
    case 'INSTANCE':
      return 'Instance';
    case 'COMPONENT':
      return 'Component';
    case 'VECTOR':
    case 'ELLIPSE':
    case 'POLYGON':
    case 'STAR':
      return 'Rect'; // Simplified for MVP
    default:
      return 'Group';
  }
}

async function extractLayout(figmaNode: SceneNode): Promise<Node['layout']> {
  const layout: Node['layout'] = {
    mode: 'absolute',
    size: {
      width: 'width' in figmaNode ? Math.round(figmaNode.width) : 100,
      height: 'height' in figmaNode ? Math.round(figmaNode.height) : 100
    }
  };

  // Check for Auto Layout - this is key for proper conversion
  if ('layoutMode' in figmaNode && figmaNode.layoutMode !== 'NONE') {
    layout.mode = 'flex';
    
    const layoutNode = figmaNode as FrameNode;
    
    layout.flex = {
      direction: layoutNode.layoutMode === 'HORIZONTAL' ? 'row' : 'column',
      gap: Math.round(layoutNode.itemSpacing || 0),
      align: mapFigmaAlignItems(layoutNode.primaryAxisAlignItems),
      justify: mapFigmaJustifyContent(layoutNode.counterAxisAlignItems),
      padding: {
        top: Math.round(layoutNode.paddingTop || 0),
        right: Math.round(layoutNode.paddingRight || 0),
        bottom: Math.round(layoutNode.paddingBottom || 0),
        left: Math.round(layoutNode.paddingLeft || 0)
      }
    };

    // Handle child sizing within auto layout
    if ('layoutGrow' in figmaNode && figmaNode.layoutGrow === 1) {
      layout.size.width = 'fill';
    } else if ('layoutSizingHorizontal' in figmaNode) {
      if (figmaNode.layoutSizingHorizontal === 'HUG') {
        layout.size.width = 'hug';
      } else if (figmaNode.layoutSizingHorizontal === 'FILL') {
        layout.size.width = 'fill';
      }
    }
    
    if ('layoutSizingVertical' in figmaNode) {
      if (figmaNode.layoutSizingVertical === 'HUG') {
        layout.size.height = 'hug';
      } else if (figmaNode.layoutSizingVertical === 'FILL') {
        layout.size.height = 'fill';
      }
    }
  } else {
    // For non-auto-layout nodes, use absolute positioning
    layout.mode = 'absolute';
    layout.position = {
      x: Math.round('x' in figmaNode ? figmaNode.x : 0),
      y: Math.round('y' in figmaNode ? figmaNode.y : 0)
    };
  }

  return layout;
}

// Better mapping functions for Figma alignment
function mapFigmaAlignItems(align: string | undefined): 'start' | 'center' | 'end' | 'stretch' {
  switch (align) {
    case 'MIN': return 'start';
    case 'CENTER': return 'center';
    case 'MAX': return 'end';
    case 'STRETCH': return 'stretch';
    default: return 'start';
  }
}

function mapFigmaJustifyContent(align: string | undefined): 'start' | 'center' | 'end' | 'space-between' | 'space-around' {
  switch (align) {
    case 'MIN': return 'start';
    case 'CENTER': return 'center';
    case 'MAX': return 'end';
    case 'SPACE_BETWEEN': return 'space-between';
    case 'SPACE_AROUND': return 'space-around';
    default: 'start';
  }
}

function mapFigmaAlign(align: string | undefined): 'start' | 'center' | 'end' | 'stretch' {
  switch (align) {
    case 'MIN': return 'start';
    case 'CENTER': return 'center';
    case 'MAX': return 'end';
    default: return 'start';
  }
}

function mapFigmaJustify(align: string | undefined): 'start' | 'center' | 'end' | 'space-between' | 'space-around' {
  switch (align) {
    case 'MIN': return 'start';
    case 'CENTER': return 'center';
    case 'MAX': return 'end';
    case 'SPACE_BETWEEN': return 'space-between';
    default: return 'start';
  }
}

async function extractStyle(figmaNode: SceneNode, snapshot: ProjectSnapshot): Promise<Node['style']> {
  const style: Node['style'] = {};

  // Background fills
  if ('fills' in figmaNode && figmaNode.fills && Array.isArray(figmaNode.fills)) {
    const fill = figmaNode.fills.find(f => f.visible !== false);
    if (fill && fill.type === 'SOLID' && 'color' in fill) {
      style.background = {
        type: 'solid',
        value: figmaColorToHex({
          r: fill.color.r,
          g: fill.color.g,
          b: fill.color.b,
          a: fill.opacity || 1
        })
      };
    } else if (fill && fill.type === 'IMAGE') {
      const imageHash = fill.imageHash;
      if (imageHash) {
        const assetId = await exportImage(figmaNode, imageHash, snapshot);
        if (assetId) {
          style.background = {
            type: 'image',
            value: assetId
          };
        }
      }
    }
  }

  // Strokes/borders
  if ('strokes' in figmaNode && figmaNode.strokes && Array.isArray(figmaNode.strokes)) {
    const stroke = figmaNode.strokes.find(s => s.visible !== false);
    if (stroke && stroke.type === 'SOLID' && 'color' in stroke) {
      style.border = {
        width: 'strokeWeight' in figmaNode ? figmaNode.strokeWeight || 1 : 1,
        color: figmaColorToHex({
          r: stroke.color.r,
          g: stroke.color.g,
          b: stroke.color.b,
          a: stroke.opacity || 1
        }),
        style: 'solid'
      };
    }
  }

  // Corner radius
  if ('cornerRadius' in figmaNode) {
    if (typeof figmaNode.cornerRadius === 'number') {
      style.radius = figmaNode.cornerRadius;
    } else if (figmaNode.cornerRadius && typeof figmaNode.cornerRadius === 'object') {
      // Handle mixed corner radius
      const radii = figmaNode.cornerRadius as any;
      style.radius = radii.topLeftRadius || 0;
    }
  }

  // Effects (shadows, blurs)
  if ('effects' in figmaNode && figmaNode.effects && Array.isArray(figmaNode.effects)) {
    const shadow = figmaNode.effects.find(e => e.type === 'DROP_SHADOW' && e.visible !== false);
    if (shadow && 'color' in shadow) {
      style.shadow = {
        x: shadow.offset?.x || 0,
        y: shadow.offset?.y || 0,
        blur: shadow.radius || 0,
        color: figmaColorToHex({
          r: shadow.color.r,
          g: shadow.color.g,
          b: shadow.color.b,
          a: shadow.color.a || 1
        })
      };
    }
  }

  // Opacity
  if ('opacity' in figmaNode && typeof figmaNode.opacity === 'number') {
    style.opacity = figmaNode.opacity;
  }

  // Text-specific styles
  if (figmaNode.type === 'TEXT') {
    const textNode = figmaNode as TextNode;
    
    // Handle mixed text styles by using the first character's style
    const firstCharStyle = textNode.getRangeTextStyleId(0, 1);
    
    style.fontSize = typeof textNode.fontSize === 'number' ? textNode.fontSize : 16;
    style.fontWeight = mapFigmaFontWeight(textNode.fontWeight);
    style.lineHeight = typeof textNode.lineHeight === 'number' ? textNode.lineHeight : 1.2;
    style.letterSpacing = typeof textNode.letterSpacing === 'number' ? textNode.letterSpacing : 0;
    style.textAlign = mapFigmaTextAlign(textNode.textAlignHorizontal);
    
    // Text color from fills
    if (textNode.fills && Array.isArray(textNode.fills)) {
      const textFill = textNode.fills.find(f => f.visible !== false && f.type === 'SOLID');
      if (textFill && 'color' in textFill) {
        style.color = figmaColorToHex({
          r: textFill.color.r,
          g: textFill.color.g,
          b: textFill.color.b,
          a: textFill.opacity || 1
        });
      }
    }
  }

  return style;
}

function mapFigmaFontWeight(weight: any): number {
  if (typeof weight === 'number') return weight;
  
  const weightMap: Record<string, number> = {
    'Thin': 100,
    'Extra Light': 200,
    'Light': 300,
    'Regular': 400,
    'Medium': 500,
    'Semi Bold': 600,
    'Bold': 700,
    'Extra Bold': 800,
    'Black': 900
  };
  
  return weightMap[weight] || 400;
}

function mapFigmaTextAlign(align: any): 'left' | 'center' | 'right' {
  switch (align) {
    case 'LEFT': return 'left';
    case 'CENTER': return 'center';
    case 'RIGHT': return 'right';
    default: return 'left';
  }
}

async function extractContent(figmaNode: SceneNode, snapshot: ProjectSnapshot): Promise<Node['content'] | undefined> {
  if (figmaNode.type === 'TEXT') {
    const textNode = figmaNode as TextNode;
    return {
      text: textNode.characters
    };
  }

  // Handle image content for rectangles with image fills
  if ('fills' in figmaNode && figmaNode.fills && Array.isArray(figmaNode.fills)) {
    const imageFill = figmaNode.fills.find(fill => fill.type === 'IMAGE');
    if (imageFill && 'imageHash' in imageFill && imageFill.imageHash) {
      const assetId = await exportImage(figmaNode, imageFill.imageHash, snapshot);
      if (assetId) {
        return {
          image: assetId
        };
      }
    }
  }

  return undefined;
}

async function exportImage(figmaNode: SceneNode, imageHash: string, snapshot: ProjectSnapshot): Promise<string | null> {
  try {
    const image = figma.getImageByHash(imageHash);
    if (!image) return null;

    const bytes = await image.getBytesAsync();
    const base64 = figma.base64Encode(bytes);
    
    const assetId = generateId();
    const asset: Asset = {
      id: assetId,
      type: 'image',
      url: `data:image/png;base64,${base64}`,
      width: 'width' in figmaNode ? figmaNode.width : 100,
      height: 'height' in figmaNode ? figmaNode.height : 100,
      format: 'png'
    };

    snapshot.assets[assetId] = asset;
    return assetId;
  } catch (error) {
    console.error('Failed to export image:', error);
    return null;
  }
}

async function extractInteractions(snapshot: ProjectSnapshot, rootFrame: FrameNode): Promise<void> {
  // Extract interactions from the selected frame and its children
  const allNodes = [rootFrame, ...getAllDescendants(rootFrame)];
  
  allNodes.forEach(node => {
    // Check for prototype interactions
    if ('reactions' in node && node.reactions) {
      node.reactions.forEach((reaction, index) => {
        if (reaction.trigger && reaction.trigger.type === 'ON_CLICK' && reaction.actions) {
          reaction.actions.forEach(action => {
            if (action.type === 'NODE' && action.destinationId) {
              // Find the destination node
              const destinationNode = figma.getNodeById(action.destinationId);
              if (destinationNode) {
                const interaction: Interaction = {
                  id: `${node.id}-${index}`,
                  trigger: 'onClick',
                  sourceNodeId: node.id,
                  action: {
                    type: 'navigate',
                    toRoute: '/' // For single frame, just refresh or scroll
                  }
                };
                snapshot.interactions.push(interaction);
              }
            }
          });
        }
      });
    }
    
    // Add mock interactions for buttons and links based on naming
    if (node.name.toLowerCase().includes('button') || 
        node.name.toLowerCase().includes('cta') ||
        node.name.toLowerCase().includes('link')) {
      const interaction: Interaction = {
        id: generateId(),
        trigger: 'onClick',
        sourceNodeId: node.id,
        action: {
          type: 'navigate',
          toRoute: '/'
        }
      };
      snapshot.interactions.push(interaction);
    }
  });
}

function getAllDescendants(node: SceneNode): SceneNode[] {
  const descendants: SceneNode[] = [];
  
  if ('children' in node && node.children) {
    for (const child of node.children) {
      descendants.push(child);
      descendants.push(...getAllDescendants(child));
    }
  }
  
  return descendants;
}