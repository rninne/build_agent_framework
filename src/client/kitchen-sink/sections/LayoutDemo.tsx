import React from 'react';
import {Heading} from '@servicenow/react-components/Heading';
import {Accordion} from '@servicenow/react-components/Accordion';
import {AccordionItem} from '@servicenow/react-components/AccordionItem';
import {Tabs} from '@servicenow/react-components/Tabs';

const section = {marginBottom:'24px'} as const;

const LayoutDemo = () => {
  const [selectedTab, setSelectedTab] = React.useState('tab1');

  return (
    <div>
      <div style={section}>
        <h3>Heading Variants</h3>
        <Heading label="Hero Heading" level={1} variant="header-hero" hasNoMargin />
        <Heading label="Primary Heading" level={2} variant="header-primary" hasNoMargin />
        <Heading label="Secondary Heading" level={3} variant="header-secondary" hasNoMargin />
        <Heading label="Title Primary" level={4} variant="title-primary" hasNoMargin />
      </div>
      <div style={section}>
        <h3>Accordion</h3>
        <Accordion headingLevel={3}>
          <AccordionItem header="Getting Started" expanded={true}>
            <p slot="content">Welcome! This section covers the basics of getting started with the platform.</p>
          </AccordionItem>
          <AccordionItem header="Configuration">
            <p slot="content">Configure your environment settings and preferences here.</p>
          </AccordionItem>
          <AccordionItem header="Advanced Topics">
            <p slot="content">Dive deeper into advanced features and customization options.</p>
          </AccordionItem>
        </Accordion>
      </div>
      <div style={section}>
        <h3>Tabs</h3>
        <Tabs
          items={[
            {id:'tab1', label:'Overview'},
            {id:'tab2', label:'Details'},
            {id:'tab3', label:'Settings'}
          ]}
          selectedItem={selectedTab}
          onSelectedItemSet={(e:any) => setSelectedTab(e.detail.payload.value)}
        />
        <p style={{marginTop:'12px'}}>
          Active tab: <strong>{selectedTab === 'tab1' ? 'Overview' : selectedTab === 'tab2' ? 'Details' : 'Settings'}</strong>
        </p>
      </div>
    </div>
  );
};

export default LayoutDemo;
