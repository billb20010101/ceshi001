const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('uosClient', {
  platform: process.platform,
  desktop: 'uos'
});
