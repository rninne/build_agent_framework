import React from 'react';
import {Avatar} from '@servicenow/react-components/Avatar';
import {Badge} from '@servicenow/react-components/Badge';
import {HighlightedValue} from '@servicenow/react-components/HighlightedValue';
import {LabelValue} from '@servicenow/react-components/LabelValue';
import {LabelValueStacked} from '@servicenow/react-components/LabelValueStacked';
import {Icon} from '@servicenow/react-components/Icon';

const row = {display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '16px'} as const;

const DataDisplayDemo = () => {
  return (
    <div>
      <h3>Avatars</h3>
      <div style={row}>
        <Avatar userName="Alice Johnson" size="xs" />
        <Avatar userName="Bob Smith" size="sm" presence="available" />
        <Avatar userName="Carol Davis" size="md" presence="busy" />
        <Avatar userName="Dan Wilson" size="lg" presence="away" />
        <Avatar userName="Eve Martinez" size="xl" presence="offline" />
      </div>

      <h3>Badges</h3>
      <div style={row}>
        <Badge value={3} color="critical" size="md" />
        <Badge value={12} color="positive" size="md" />
        <Badge value={7} color="warning" size="lg" />
        <Badge value={99} color="info" size="md" character="+" />
        <Badge value={5} color="critical" variant="secondary" size="sm" />
      </div>

      <h3>Highlighted Values</h3>
      <div style={row}>
        <HighlightedValue label="Critical" color="critical" variant="primary" />
        <HighlightedValue label="On Track" color="positive" variant="primary" showIcon icon="check-fill" />
        <HighlightedValue label="At Risk" color="warning" variant="secondary" />
        <HighlightedValue label="In Progress" color="info" variant="tertiary" />
      </div>

      <h3>Label Values</h3>
      <div style={row}>
        <LabelValue label="Assigned to" value="Beth Anglin" />
        <LabelValue label="Priority" value="High" />
        <LabelValue label="State" value="In Progress" />
      </div>

      <h3>Label Value Stacked</h3>
      <div style={row}>
        <LabelValueStacked
          align="vertical"
          size="md"
          items={[
            {label: 'Category', value: 'Network'},
            {label: 'Opened', value: '2024-01-15'},
            {label: 'SLA', value: '4 hours'},
            {label: 'Location', value: 'Building 4'}
          ]}
        />
      </div>

      <h3>Icons</h3>
      <div style={row}>
        <Icon icon="home-fill" size="sm" />
        <Icon icon="user-fill" size="md" />
        <Icon icon="magnifying-glass-fill" size="lg" />
        <Icon icon="gear-fill" size="xl" />
        <Icon icon="loader-fill" size="md" spin />
      </div>
    </div>
  );
};

export default DataDisplayDemo;
