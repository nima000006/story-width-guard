import type { Meta, StoryObj } from '@storybook/react-vite';

function WidthDemo() {
  return <section aria-label="Layout demo">
    <style>{'.width-demo {display:flex;gap:12px;flex-direction:column} @media (min-width:768px){.width-demo{flex-direction:row}}'}</style>
    <div className="width-demo">
      <button>Save draft</button>
      <button>Publish</button>
    </div>
  </section>;
}
const meta = { title: 'Checks/Width Demo', component: WidthDemo, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof WidthDemo>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
