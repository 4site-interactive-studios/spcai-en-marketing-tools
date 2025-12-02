# SPCAI EN Marketing Tools - Template Repository

This repository contains the MJML source code, assets, and JSON exports for the SPCAI (SPCA International) Engaging Networks Marketing Tools email templates.

Client Documentation can be found here:
https://docs.google.com/document/d/1_c37iKof_ETx75w7MRZUcPfLZ-2kCeBInjD-vt9P2Y8/edit?pli=1&tab=t.0#heading=h.riiwp21004ei

## Project Structure

- **`src/`**: Contains the source MJML templates.
  - `templates/main.mjml`: The master email template file.
- **`exports/`**: Contains the JSON definitions for the email blocks and the master template, ready for import into Engaging Networks.
- **`blocks-assets/`**: Contains the images used for the block thumbnails and documentation.
- **`documentation/`**: Contains detailed documentation for the templates and blocks.
  - [SPCAI EN Marketing Tools Templates Documentation.md](documentation/SPCAI%20EN%20Marketing%20Tools%20Templates%20Documentation.md): Comprehensive guide with block details and images.

## Getting Started

This project uses [MJML](https://mjml.io/) to generate responsive email HTML.

### Prerequisites

- Node.js and npm

### Installation

```bash
npm install
```

### Development

1.  **Edit Templates:** Modify the `.mjml` files in `src/templates/`.
2.  **Build:** Compile all templates to HTML in the `dist/` directory:
    ```bash
    npm run build
    ```
3.  **Watch Mode:** Automatically rebuild templates on file changes:
    ```bash
    npm run watch
    ```
4.  **Update Blocks:** If you modify the structure of a block, ensure you update the corresponding JSON file in `exports/`.
5.  **Combine Blocks:** To combine all block JSON files into a single `exports/all-blocks.json` file:
    ```bash
    npm run make-blocks
    ```

## Available Blocks

The following blocks are available for use in the "4Site Master Template":

- Button Block
- Divider Block
- Footer Block
- Headings Block
- Image Block
- Logo Header Block
- Pre-Footer Block
- 2 Column - Side by Side - Image and Text
- Side-by-Side Image, Text & Button Block
- Signature Block
- Single Image, Text & Button Block
- Spacer Block
- Text Block

For detailed configuration options and previews, please refer to the [Documentation](documentation/SPCAI%20EN%20Marketing%20Tools%20Templates%20Documentation.md).

## Color Palette

The standard SPCAI color palette used in these templates:

- `#163F58` - **Navy**
- `#E11F28` - **Logo Red**
- `#EE3124` - **Alt Red**
- `#5C5D5F` - **Dark Grey**
- `#EEEEEE` - **Light Grey**
- `#000000` - **Black**
- `#FFFFFF` - **White**
- `transparent` - **Transparent**
