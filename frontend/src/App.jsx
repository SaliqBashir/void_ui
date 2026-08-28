import React, { useState } from 'react';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Badge } from './components/Badge';
import { Input } from './components/Input';
import { Modal } from './components/Modal';
import { Alert } from './components/Alert';
import { Progress } from './components/Progress';
import { Accordion } from './components/Accordion';
import { Navbar } from './components/Navbar';
import { Tabs } from './components/Tabs';
import { Spinner } from './components/Spinner';
import { ToastContainer } from './components/Toast';
import { Footer } from './components/Footer';
import { Heading } from './components/Heading';
import { Breadcrumb } from './components/Breadcrumb';
import { ButtonGroup } from './components/ButtonGroup';
import { Dropdown } from './components/Dropdown';
import { ListGroup } from './components/ListGroup';
import { Pagination } from './components/Pagination';
import { Placeholder } from './components/Placeholder';
import { FileUpload } from './components/FileUpload';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formState, setFormState] = useState('idle');
  const [inputValue, setInputValue] = useState('');
  const [toasts, setToasts] = useState([]);
  const [showAlert, setShowAlert] = useState(true);

  const addToast = (variant) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title: `SYSTEM ${variant.toUpperCase()}`, message: 'Action executed successfully.', duration: 4000 }]);
  };
  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleMockSubmit = async () => {
    setFormState('loading');
    setTimeout(() => {
      setFormState('success');
      addToast('success');
      setTimeout(() => setFormState('idle'), 2000);
    }, 1500);
  };

  return (
    <>
      <div className="noise-overlay"></div>
      <div className="scanline"></div>
      
      <Navbar 
        brand="VOID_UI" 
        links={[{label: 'Docs', href: '#'}, {label: 'Components', href: '#'}, {label: 'Github', href: '#'}]} 
      />
      
      <div style={{ padding: '2rem 4rem', maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
          
          {/* Headings Section */}
          <Card title="Headings">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Heading level={3}>Heading Level 3</Heading>
              <Heading level={4}>Heading Level 4</Heading>
              <Heading level={5}>Heading Level 5</Heading>
              <Heading level={6}>Heading Level 6</Heading>
            </div>
          </Card>
          
          {/* Alerts Section */}
          <Card title="Alerts">
            {showAlert && (
              <Alert variant="red" onClose={() => setShowAlert(false)}>
                CRITICAL WARNING: System core temp is exceeding limits.
              </Alert>
            )}
            <Alert variant="cyan">INITIALIZATION SEQUENCE COMPLETE.</Alert>
            <Alert variant="yellow">Update available for cybernetics firmware.</Alert>
          </Card>

          {/* Progress Section */}
          <Card title="Progress Bars">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Progress value={75} color="cyan" />
              <Progress value={45} color="yellow" />
              <Progress value={92} color="red" />
            </div>
          </Card>

          {/* Accordion Section */}
          <Card title="Accordion">
            <Accordion items={[
              { title: 'SECURITY PROTOCOLS', content: 'All network interfaces are currently monitored and encrypted.' },
              { title: 'SYSTEM LOGS', content: 'No anomalies detected in the last 24 hours.' },
              { title: 'USER DATA', content: 'Encrypted at rest with AES-256.' }
            ]} />
          </Card>

          {/* Tabs Section */}
          <Card title="Tabs">
            <Tabs tabs={[
              { label: 'CONSOLE', content: '>> Executing startup script...' },
              { label: 'NETWORK', content: 'Ping: 12ms. Packet loss: 0%.' },
              { label: 'PROCESSES', content: 'PID 1: INIT. PID 2: DAEMON.' }
            ]} />
          </Card>

          {/* Spinners Section */}
          <Card title="Spinners & Loaders">
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', height: '100px' }}>
              <Spinner variant="spin" />
              <Spinner variant="box" />
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>RENDERING...</span>
            </div>
          </Card>

          {/* Toasts Trigger Section */}
          <Card title="Toasts & Notifications">
            <p style={{ marginBottom: '1rem' }}>Trigger floating notifications.</p>
            <Button variant="yellow" onClick={() => addToast('warning')}>Spawn Toast</Button>
          </Card>

          {/* Buttons Section (Original) */}
          <Card title="Buttons">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
              <Button variant="primary">Default</Button>
              <Button variant="cyan">Primary Action</Button>
              <Button variant="red">Secondary Action</Button>
            </div>
          </Card>

          {/* Forms Section */}
          <Card title="Forms & Inputs">
            <div className="form-group-void">
              <label className="form-label-void">Text Input</label>
              <Input 
                placeholder="Enter your alias..." 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </div>

            <div className="form-group-void">
              <label className="form-label-void">Select Dropdown</label>
              <Dropdown 
                label="Select Action" 
                variant="cyan"
                items={[
                  { label: 'Initialize', href: '#' },
                  { label: 'Process', href: '#' },
                  { label: 'Terminate', href: '#' }
                ]} 
              />
            </div>

            <div className="form-group-void">
              <label className="form-label-void">Textarea</label>
              <textarea className="input-void" placeholder="Enter log data..."></textarea>
            </div>

            <div className="form-group-void">
              <label className="form-label-void">Radio Buttons</label>
              <div className="form-check-group">
                <input type="radio" name="radioGrp" id="radio1" className="radio-void" defaultChecked />
                <label htmlFor="radio1" style={{fontFamily: 'var(--font-mono)'}}>Active</label>
              </div>
              <div className="form-check-group">
                <input type="radio" name="radioGrp" id="radio2" className="radio-void" />
                <label htmlFor="radio2" style={{fontFamily: 'var(--font-mono)'}}>Standby</label>
              </div>
            </div>

            <div className="form-group-void">
              <label className="form-label-void">Checkboxes</label>
              <div className="form-check-group">
                <input type="checkbox" id="chk1" className="checkbox-void" defaultChecked />
                <label htmlFor="chk1" style={{fontFamily: 'var(--font-mono)'}}>Enable Logging</label>
              </div>
              <div className="form-check-group">
                <input type="checkbox" id="chk2" className="checkbox-void" />
                <label htmlFor="chk2" style={{fontFamily: 'var(--font-mono)'}}>Force Override</label>
              </div>
            </div>

            <div className="form-group-void">
              <label className="form-label-void">File Upload</label>
              <FileUpload />
            </div>

            <Button 
              variant={formState === 'success' ? 'cyan' : 'primary'}
              onClick={handleMockSubmit}
              style={{ width: '100%', marginTop: '1rem' }}
            >
              {formState === 'loading' ? 'Processing...' : formState === 'success' ? 'Success!' : 'Execute Form'}
            </Button>
          </Card>


          {/* Breadcrumb & Pagination Section */}
          <Card title="Navigation Controls">
            <Breadcrumb items={[
              { label: 'Home', href: '#' },
              { label: 'Library', href: '#' },
              { label: 'Components' }
            ]} />
            <Pagination pages={[1, 2, 3]} currentPage={2} />
          </Card>

          {/* Placeholders Section */}
          <Card title="Placeholders (Skeleton)">
            <Placeholder width="100%" height="20px" />
            <Placeholder width="80%" height="20px" />
            <Placeholder width="90%" height="20px" />
          </Card>
        </div>

        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)}
          title="SYSTEM OVERRIDE"
        >
          <p style={{ fontFamily: 'var(--font-mono)' }}>Are you sure you want to proceed with this highly destructive action? This cannot be undone.</p>
        </Modal>

      </div>
      
      <Footer 
        text="VOID_UI" 
        links={[
          {label: 'Privacy Policy', href: '#'}, 
          {label: 'Terms of Service', href: '#'}, 
          {label: 'Contact', href: '#'}
        ]} 
      />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </>
  );
}

export default App;
