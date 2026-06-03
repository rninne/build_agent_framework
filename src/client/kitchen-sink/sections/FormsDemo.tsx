import React from 'react';
import {Input} from '@servicenow/react-components/Input';
import {Textarea} from '@servicenow/react-components/Textarea';
import {Select} from '@servicenow/react-components/Select';
import {Dropdown} from '@servicenow/react-components/Dropdown';
import {Checkbox} from '@servicenow/react-components/Checkbox';
import {RadioButtons} from '@servicenow/react-components/RadioButtons';
import {Toggle} from '@servicenow/react-components/Toggle';
import {DateTime} from '@servicenow/react-components/DateTime';
import {Typeahead} from '@servicenow/react-components/Typeahead';

const wrap = {display:'flex', gap:'12px', flexWrap:'wrap'} as const;
const section = {marginBottom:'24px'} as const;

const FormsDemo = () => {
  const [checked, setChecked] = React.useState(true);
  const [toggled, setToggled] = React.useState(false);
  const [priority, setPriority] = React.useState('2');

  return (
    <div>
      <div style={section}>
        <h3>Input</h3>
        <div style={wrap}>
          <Input label="Full Name" type="text" />
          <Input label="Email" type="email" placeholder="user@example.com" />
          <Input label="Quantity" type="number" />
          <Input label="Disabled" type="text" disabled={true} value="Cannot edit" />
        </div>
      </div>
      <div style={section}>
        <h3>Textarea</h3>
        <Textarea label="Description" placeholder="Enter details..." rows={3} maxlength={200} showCounter={true} />
      </div>
      <div style={section}>
        <h3>Select</h3>
        <Select label="Priority" items={[
          {id:'1',label:'Low'},{id:'2',label:'Medium'},
          {id:'3',label:'High'},{id:'4',label:'Critical'}
        ]} selectedItem={priority} onSelectedItemSet={(e:any)=>setPriority(e.detail.payload.value)} />
      </div>
      <div style={section}>
        <h3>Dropdown</h3>
        <div style={wrap}>
          <Dropdown placeholder="Single select" select="single" items={[
            {id:'a',label:'Option A'},{id:'b',label:'Option B'},{id:'c',label:'Option C'}
          ]} />
          <Dropdown placeholder="Multi select" select="multi" items={[
            {id:'x',label:'Red'},{id:'y',label:'Green'},{id:'z',label:'Blue'}
          ]} />
        </div>
      </div>
      <div style={section}>
        <h3>Checkbox</h3>
        <div style={wrap}>
          <Checkbox label="Checked" checked={checked} manageChecked={true} onCheckedSet={(e:any)=>setChecked(e.detail.payload.value)} />
          <Checkbox label="Unchecked" checked={false} />
        </div>
      </div>
      <div style={section}>
        <h3>RadioButtons</h3>
        <RadioButtons name="demo-size" label="Size" layout="vertical" options={[
          {id:'s',label:'Small'},{id:'m',label:'Medium'},{id:'l',label:'Large'}
        ]} />
      </div>
      <div style={section}>
        <h3>Toggle</h3>
        <Toggle label={toggled?'On':'Off'} checked={toggled} manageChecked={true} onCheckedSet={(e:any)=>setToggled(e.detail.payload.value)} />
      </div>
      <div style={section}>
        <h3>DateTime</h3>
        <DateTime label="Select Date" format="yyyy-MM-dd" type="date" />
      </div>
      <div style={section}>
        <h3>Typeahead</h3>
        <Typeahead label="City" search="contains" placeholder="Search cities..." items={[
          {id:'ny',label:'New York'},{id:'la',label:'Los Angeles'},
          {id:'ch',label:'Chicago'},{id:'sf',label:'San Francisco'}
        ]} />
      </div>
    </div>
  );
};

export default FormsDemo;
