import React from 'react';
import {Breadcrumbs} from '@servicenow/react-components/Breadcrumbs';
import {TextLink} from '@servicenow/react-components/TextLink';

const section = {marginBottom:'24px'} as const;
const wrap = {display:'flex', gap:'12px', flexWrap:'wrap', alignItems:'center'} as const;

const NavigationDemo = () => {
  return (
    <div>
      <div style={section}>
        <h3>Breadcrumbs</h3>
        <Breadcrumbs items={[
          {label:'Home', href:'#', icon:'home-fill'},
          {label:'Products', href:'#'},
          {label:'Category', href:'#'},
          {label:'Current Item'}
        ]} />
      </div>
      <div style={section}>
        <h3>TextLink</h3>
        <div style={wrap}>
          <TextLink label="Basic Link" href="#" />
          <TextLink label="With Icon" href="#" iconEnd="arrow-right-fill" />
          <TextLink label="Opens Window" href="https://www.servicenow.com" opensWindow={true} />
          <TextLink label="Underlined" href="#" underlined={true} />
        </div>
      </div>
    </div>
  );
};

export default NavigationDemo;
