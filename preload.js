const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('api', {
  clearPartition: (p) => ipcRenderer.invoke('clear-partition', p),
  cleanupPartitions: (ids) => ipcRenderer.invoke('cleanup-partitions', ids),
  relaunch: () => ipcRenderer.invoke('relaunch'),
  applyProxy: (id) => ipcRenderer.invoke('apply-proxy', id),
  getProxy: (id) => ipcRenderer.invoke('get-proxy', id),
  saveProxy: (id, cfg) => ipcRenderer.invoke('save-proxy', id, cfg),
  testProxy: (cfg, id) => ipcRenderer.invoke('test-proxy', cfg, id),
  toggleFullscreen: () => ipcRenderer.invoke('toggle-fullscreen'),
  togglePin: () => ipcRenderer.invoke('toggle-pin'),
  setUnread: (n) => ipcRenderer.send('unread', n),
  getAvatars: (ids) => ipcRenderer.invoke('get-avatars', ids),
  pickAvatar: (id) => ipcRenderer.invoke('pick-avatar', id),
  setAvatarFile: (id, file) => ipcRenderer.invoke('set-avatar-file', id, file),
  clearAvatar: (id) => ipcRenderer.invoke('clear-avatar', id),
  pathForFile: (file) => { try { return webUtils.getPathForFile(file); } catch { return ''; } },
  onSwitch: (cb) => ipcRenderer.on('switch-account', (_e, n) => cb(n))
});
