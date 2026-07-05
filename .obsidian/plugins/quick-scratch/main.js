const { Notice, Plugin, TFile } = require('obsidian');

module.exports = class QuickScratchPlugin extends Plugin {
  async onload() {
    this.addCommand({
      id: 'open-scratch',
      name: 'Open scratch',
      callback: async () => {
        const path = '0-inbox/_scratch.md';
        const file = this.app.vault.getAbstractFileByPath(path);

        if (!(file instanceof TFile)) {
          new Notice(`Note not found: ${path}`);
          return;
        }

        await this.app.workspace.getLeaf(false).openFile(file);
      },
    });
  }
};
