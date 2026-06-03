import React from 'react';
import {Button} from '@servicenow/react-components/Button';
import {Modal} from '@servicenow/react-components/Modal';

const section = {marginBottom:'24px'} as const;

const OverlaysDemo = () => {
  const [modalOpen, setModalOpen] = React.useState(false);

  return (
    <div>
      <div style={section}>
        <h3>Modal</h3>
        <Button label="Open Modal" variant="primary" onClick={() => setModalOpen(true)} />
        <Modal
          opened={modalOpen}
          size="md"
          headerLabel="Confirm Action"
          content="Are you sure you want to proceed with this action? This operation cannot be undone."
          footerActions={[
            {label:'Cancel', variant:'secondary'},
            {label:'Confirm', variant:'primary'}
          ]}
          onOpenedSet={(e:any) => setModalOpen(e.detail.payload.value)}
          onFooterActionClicked={(e:any) => {
            setModalOpen(false);
          }}
        />
      </div>
      <div style={section}>
        <h3>Tooltip</h3>
        <p style={{padding:'12px', background:'#f4f4f4', borderRadius:'4px'}}>
          <strong>Note:</strong> The Tooltip component requires a <code>targetRef</code> prop
          pointing to an HTMLElement (via <code>useRef</code>). It renders as a floating overlay
          anchored to the referenced element. Hover-triggered tooltips pair well with icon buttons
          or info indicators to provide contextual help text.
        </p>
      </div>
    </div>
  );
};

export default OverlaysDemo;
