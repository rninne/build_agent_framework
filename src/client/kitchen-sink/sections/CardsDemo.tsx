import React from 'react';
import {Card} from '@servicenow/react-components/Card';
import {CardHeader} from '@servicenow/react-components/CardHeader';
import {CardDivider} from '@servicenow/react-components/CardDivider';

const row = {display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: '16px'} as const;

const CardsDemo = () => {
  return (
    <div>
      <h3>Basic Card</h3>
      <div style={row}>
        <Card size="md">
          <div style={{padding: '16px'}}>
            <p style={{margin: 0}}>A simple card with basic text content. Cards provide a surface for grouping related information.</p>
          </div>
        </Card>
      </div>

      <h3>Card with Header</h3>
      <div style={row}>
        <Card size="md">
          <CardHeader
            heading={{label: 'Incident INC0012345', level: 3, size: 'md'}}
            tagline={{label: 'High Priority', icon: 'flag-fill', variant: 'secondary'}}
            caption={{label: 'Opened 2 hours ago'}}
            actions={[{icon: 'overflow-vertical-fill', label: 'More actions'}]}
            onActionClicked={() => {}}
          />
          <div style={{padding: '0 16px 16px'}}>
            <p style={{margin: 0}}>VPN connectivity issues reported by multiple users in Building 4.</p>
          </div>
        </Card>
      </div>

      <h3>Cards with Sidebar Colors</h3>
      <div style={row}>
        <Card size="sm" sidebar={{color: 'critical', variant: 'primary'}}>
          <div style={{padding: '16px'}}>
            <p style={{margin: 0}}>Critical - Server Down</p>
          </div>
        </Card>
        <Card size="sm" sidebar={{color: 'positive', variant: 'primary'}}>
          <div style={{padding: '16px'}}>
            <p style={{margin: 0}}>Positive - Resolved</p>
          </div>
        </Card>
        <Card size="sm" sidebar={{color: 'info', variant: 'primary'}}>
          <div style={{padding: '16px'}}>
            <p style={{margin: 0}}>Info - Under Review</p>
          </div>
        </Card>
      </div>

      <h3>Clickable Card</h3>
      <div style={row}>
        <Card size="md" interaction="click" onClicked={() => {}}>
          <div style={{padding: '16px'}}>
            <p style={{margin: 0}}>Click this card to navigate to the detail view. Hover to see the interactive state.</p>
          </div>
        </Card>
      </div>

      <h3>Card with Divider</h3>
      <div style={row}>
        <Card size="md">
          <div style={{padding: '16px'}}>
            <p style={{margin: 0}}>Section A: Request details and summary information.</p>
          </div>
          <CardDivider />
          <div style={{padding: '16px'}}>
            <p style={{margin: 0}}>Section B: Approval status and assigned team members.</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CardsDemo;
