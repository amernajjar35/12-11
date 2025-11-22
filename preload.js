const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('elegant', {
  loadMembers: () => ipcRenderer.invoke('load-members'),
  saveMembers: (members) => ipcRenderer.invoke('save-members', members),
  getAppPath: () => ipcRenderer.invoke('get-app-path')
});
