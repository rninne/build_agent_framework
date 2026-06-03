import React from 'react';
import {Button} from '@servicenow/react-components/Button';
import {ButtonBare} from '@servicenow/react-components/ButtonBare';
import {ButtonIconic} from '@servicenow/react-components/ButtonIconic';
import {ButtonStateful} from '@servicenow/react-components/ButtonStateful';
import {SplitButton} from '@servicenow/react-components/SplitButton';

const row = {display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '16px'} as const;

const ActionsDemo = () => {
  const [fav, setFav] = React.useState(false);

  return (
    <div>
      <h3>Button Variants</h3>
      <div style={row}>
        <Button label="Primary" variant="primary" onClicked={() => {}} />
        <Button label="Secondary" variant="secondary" onClicked={() => {}} />
        <Button label="Positive" variant="primary-positive" onClicked={() => {}} />
        <Button label="Negative" variant="primary-negative" onClicked={() => {}} />
        <Button label="Tertiary" variant="tertiary" onClicked={() => {}} />
        <Button label="With Icon" variant="primary" icon="plus-fill" onClicked={() => {}} />
        <Button label="Disabled" variant="primary" disabled onClicked={() => {}} />
      </div>

      <h3>ButtonBare</h3>
      <div style={row}>
        <ButtonBare label="Icon Start" iconStart="home-fill" onClicked={() => {}} />
        <ButtonBare label="Icon End" iconEnd="chevron-right-fill" onClicked={() => {}} />
        <ButtonBare label="Both Icons" iconStart="filter-fill" iconEnd="chevron-down-fill" onClicked={() => {}} />
      </div>

      <h3>ButtonIconic</h3>
      <div style={row}>
        <ButtonIconic icon="pencil-fill" bare tooltipContent="Edit record" configAria={{'aria-label': 'Edit'}} onClicked={() => {}} />
        <ButtonIconic icon="trash-fill" bare tooltipContent="Delete record" configAria={{'aria-label': 'Delete'}} onClicked={() => {}} />
        <ButtonIconic icon="share-fill" variant="primary" tooltipContent="Share item" configAria={{'aria-label': 'Share'}} onClicked={() => {}} />
        <ButtonIconic icon="download-fill" variant="secondary" tooltipContent="Download file" configAria={{'aria-label': 'Download'}} onClicked={() => {}} />
      </div>

      <h3>ButtonStateful</h3>
      <div style={row}>
        <ButtonStateful icon="star-fill" selected={fav} configAria={{'aria-label': 'Favorite'}} onSelectedSet={(e) => setFav(e.detail.payload.value)} />
      </div>

      <h3>SplitButton</h3>
      <div style={row}>
        <SplitButton
          label="Save"
          variant="primary"
          items={[{id: 'save-close', label: 'Save & Close'}, {id: 'save-new', label: 'Save & New'}, {id: 'save-copy', label: 'Save as Copy'}]}
          onActionClicked={() => {}}
          onItemClicked={() => {}}
        />
      </div>
    </div>
  );
};

export default ActionsDemo;
