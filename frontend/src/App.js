import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './index.css';

const defaultHyperV = {
  name: '', generation: '2', memoryMB: 4096, dynamicMemory: false,
  minMemoryMB: 2048, maxMemoryMB: 8192, cpuCount: 2, networkSwitch: '',
  vhdPath: '', vhdSizeGB: 100, vmPath: '', checkpointType: 'Production'
};

const defaultProxmox = {
  nodeName: '', vmName: '', vmId: 100, cores: 2, memoryMB: 4096,
  storage: 'local-lvm', diskGB: 32, osType: 'l26', isoImage: '',
  networkModel: 'virtio', networkBridge: 'vmbr0', agentEnabled: true
};

function App() {
  const [hyperv, setHyperv] = useState(defaultHyperV);
  const [proxmox, setProxmox] = useState(defaultProxmox);
  const [hypervList, setHypervList] = useState([]);
  const [proxmoxList, setProxmoxList] = useState([]);
  const [message, setMessage] = useState('');

  const loadData = async () => {
    try {
      const [h, p] = await Promise.all([
        axios.get('/api/hyperv'),
        axios.get('/api/proxmox')
      ]);
      setHypervList(h.data);
      setProxmoxList(p.data);
    } catch (err) {
      console.error(err);
      setMessage('Unable to fetch VM configurations (backend may not be running).');
    }
  };

  useEffect(() => { loadData(); }, []);

  const onSubmitHyperV = async (event) => {
    event.preventDefault();
    try {
      await axios.post('/api/hyperv', hyperv);
      setMessage('Hyper-V config saved successfully.');
      setHyperv(defaultHyperV);
      await loadData();
    } catch (err) {
      console.error(err);
      setMessage('Save failed for Hyper-V config.');
    }
  };

  const onSubmitProxmox = async (event) => {
    event.preventDefault();
    try {
      await axios.post('/api/proxmox', proxmox);
      setMessage('Proxmox config saved successfully.');
      setProxmox(defaultProxmox);
      await loadData();
    } catch (err) {
      console.error(err);
      setMessage('Save failed for Proxmox config.');
    }
  };

  return (
    <div className="container">
      <h1>VM Configurator (Hyper-V + Proxmox)</h1>
      {message && <p>{message}</p>}
      <div style={{ display: 'flex', gap: '20px' }}>
        <form style={{ flex: 1 }} onSubmit={onSubmitHyperV}>
          <fieldset>
            <legend>Hyper-V Configuration</legend>
            <div>
              <label>Name</label>
              <input type="text" value={hyperv.name} onChange={(e) => setHyperv({ ...hyperv, name: e.target.value })} />
            </div>
            <div>
              <label>Generation</label>
              <select value={hyperv.generation} onChange={(e) => setHyperv({ ...hyperv, generation: e.target.value })}>
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </div>
            <div><label>Memory (MB)</label><input type="number" value={hyperv.memoryMB} onChange={(e) => setHyperv({ ...hyperv, memoryMB: parseInt(e.target.value, 10) })} /></div>
            <div><label>Dynamic Memory</label><input type="checkbox" checked={hyperv.dynamicMemory} onChange={(e) => setHyperv({ ...hyperv, dynamicMemory: e.target.checked })} /></div>
            <div><label>Min Memory (MB)</label><input type="number" value={hyperv.minMemoryMB} onChange={(e) => setHyperv({ ...hyperv, minMemoryMB: parseInt(e.target.value, 10) })} /></div>
            <div><label>Max Memory (MB)</label><input type="number" value={hyperv.maxMemoryMB} onChange={(e) => setHyperv({ ...hyperv, maxMemoryMB: parseInt(e.target.value, 10) })} /></div>
            <div><label>vCPU Count</label><input type="number" value={hyperv.cpuCount} onChange={(e) => setHyperv({ ...hyperv, cpuCount: parseInt(e.target.value, 10) })} /></div>
            <div><label>Network Switch</label><input type="text" value={hyperv.networkSwitch} onChange={(e) => setHyperv({ ...hyperv, networkSwitch: e.target.value })} /></div>
            <div><label>VHD Path</label><input type="text" value={hyperv.vhdPath} onChange={(e) => setHyperv({ ...hyperv, vhdPath: e.target.value })} /></div>
            <div><label>VHD Size (GB)</label><input type="number" value={hyperv.vhdSizeGB} onChange={(e) => setHyperv({ ...hyperv, vhdSizeGB: parseInt(e.target.value, 10) })} /></div>
            <div><label>VM Path</label><input type="text" value={hyperv.vmPath} onChange={(e) => setHyperv({ ...hyperv, vmPath: e.target.value })} /></div>
            <div><label>Checkpoint Type</label><select value={hyperv.checkpointType} onChange={(e) => setHyperv({ ...hyperv, checkpointType: e.target.value })}>
              <option>Production</option>
              <option>Standard</option>
            </select></div>
            <button type="submit">Save Hyper-V Config</button>
          </fieldset>
        </form>

        <form style={{ flex: 1 }} onSubmit={onSubmitProxmox}>
          <fieldset>
            <legend>Proxmox Configuration</legend>
            <div><label>Node Name</label><input type="text" value={proxmox.nodeName} onChange={(e) => setProxmox({ ...proxmox, nodeName: e.target.value })} /></div>
            <div><label>VM Name</label><input type="text" value={proxmox.vmName} onChange={(e) => setProxmox({ ...proxmox, vmName: e.target.value })} /></div>
            <div><label>VM ID</label><input type="number" value={proxmox.vmId} onChange={(e) => setProxmox({ ...proxmox, vmId: parseInt(e.target.value,10) })} /></div>
            <div><label>Cores</label><input type="number" value={proxmox.cores} onChange={(e) => setProxmox({ ...proxmox, cores: parseInt(e.target.value,10) })} /></div>
            <div><label>Memory (MB)</label><input type="number" value={proxmox.memoryMB} onChange={(e) => setProxmox({ ...proxmox, memoryMB: parseInt(e.target.value,10) })} /></div>
            <div><label>Storage</label><input type="text" value={proxmox.storage} onChange={(e) => setProxmox({ ...proxmox, storage: e.target.value })} /></div>
            <div><label>Disk (GB)</label><input type="number" value={proxmox.diskGB} onChange={(e) => setProxmox({ ...proxmox, diskGB: parseInt(e.target.value,10) })} /></div>
            <div><label>OS Type</label><input type="text" value={proxmox.osType} onChange={(e) => setProxmox({ ...proxmox, osType: e.target.value })} /></div>
            <div><label>ISO Image</label><input type="text" value={proxmox.isoImage} onChange={(e) => setProxmox({ ...proxmox, isoImage: e.target.value })} /></div>
            <div><label>Network Model</label><input type="text" value={proxmox.networkModel} onChange={(e) => setProxmox({ ...proxmox, networkModel: e.target.value })} /></div>
            <div><label>Network Bridge</label><input type="text" value={proxmox.networkBridge} onChange={(e) => setProxmox({ ...proxmox, networkBridge: e.target.value })} /></div>
            <div><label>Agent Enabled</label><input type="checkbox" checked={proxmox.agentEnabled} onChange={(e) => setProxmox({ ...proxmox, agentEnabled: e.target.checked })} /></div>
            <button type="submit">Save Proxmox Config</button>
          </fieldset>
        </form>
      </div>

      <div className="table-container">
        <h2>Saved Hyper-V Configurations</h2>
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Generation</th><th>Memory</th><th>CPU</th><th>Switch</th><th>VHD</th><th>SizeGB</th><th>VM Path</th><th>Checkpoint</th></tr>
          </thead>
          <tbody>
            {hypervList.map(cfg => (
              <tr key={cfg.id}><td>{cfg.id}</td><td>{cfg.name}</td><td>{cfg.generation}</td><td>{cfg.memoryMB}</td><td>{cfg.cpuCount}</td><td>{cfg.networkSwitch}</td><td>{cfg.vhdPath}</td><td>{cfg.vhdSizeGB}</td><td>{cfg.vmPath}</td><td>{cfg.checkpointType}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-container">
        <h2>Saved Proxmox Configurations</h2>
        <table>
          <thead>
            <tr><th>ID</th><th>Node</th><th>VM Name</th><th>VMID</th><th>Cores</th><th>Memory</th><th>Storage</th><th>DiskGB</th><th>OS</th><th>ISO</th><th>Net</th><th>Bridge</th></tr>
          </thead>
          <tbody>
            {proxmoxList.map(cfg => (
              <tr key={cfg.id}><td>{cfg.id}</td><td>{cfg.nodeName}</td><td>{cfg.vmName}</td><td>{cfg.vmId}</td><td>{cfg.cores}</td><td>{cfg.memoryMB}</td><td>{cfg.storage}</td><td>{cfg.diskGB}</td><td>{cfg.osType}</td><td>{cfg.isoImage}</td><td>{cfg.networkModel}</td><td>{cfg.networkBridge}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
