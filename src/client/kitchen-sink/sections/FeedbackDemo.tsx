import React from 'react';
import {Alert} from '@servicenow/react-components/Alert';
import {ProgressBar} from '@servicenow/react-components/ProgressBar';
import {Loader} from '@servicenow/react-components/Loader';
import {TemplateMessage} from '@servicenow/react-components/TemplateMessage';

const row = {display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '16px'} as const;
const stack = {display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px'} as const;

const FeedbackDemo = () => {
  return (
    <div>
      <h3>Alerts</h3>
      <div style={stack}>
        <Alert status="info" header="System Maintenance" content="Scheduled maintenance window: Saturday 2AM-4AM EST." action={{type: 'dismiss'}} onActionClicked={() => {}} />
        <Alert status="positive" header="Deployment Successful" content="Version 2.4.1 has been deployed to production." action={{type: 'dismiss'}} onActionClicked={() => {}} />
        <Alert status="warning" header="Certificate Expiring" content="SSL certificate for api.example.com expires in 7 days." action={{type: 'acknowledge', label: 'Acknowledge'}} onActionClicked={() => {}} />
        <Alert status="critical" header="Service Outage" content="Database cluster node-3 is unreachable. Failover initiated." action={{type: 'acknowledge', label: 'View Details'}} onActionClicked={() => {}} />
      </div>

      <h3>Progress Bars</h3>
      <div style={stack}>
        <ProgressBar label="Upload progress" value={0.75} pathType="initial" size="md" />
        <ProgressBar label="Loading records" pathType="initial" size="md" />
        <ProgressBar label="Health check" value={0.9} pathType="positive" size="sm" />
        <ProgressBar label="Disk usage" value={0.85} pathType="alert" size="md" />
        <ProgressBar label="Failed tasks" value={0.4} pathType="error" size="lg" />
      </div>

      <h3>Loader</h3>
      <div style={row}>
        <Loader label="Loading dashboard data..." size="lg" />
      </div>

      <h3>Template Message</h3>
      <div style={{marginBottom: '16px'}}>
        <TemplateMessage
          heading={{label: 'No results found', level: 2}}
          content="Try adjusting your search filters or broadening your query to find what you are looking for."
          illustration="no-search-results"
          actions={[{label: 'Clear Filters', variant: 'secondary'}]}
          onActionClicked={() => {}}
        />
      </div>
    </div>
  );
};

export default FeedbackDemo;
