import type { Meta, StoryObj } from "@storybook/react-vite";
import MyLabel from "../components/MyLabel";
import '../components/MyLabel.css';


const meta = {
    title: 'UI/labels/MyLabel',
    component: MyLabel,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered'
    },
    argTypes: {
        size: {control: 'inline-radio'}
    }
} satisfies Meta<typeof MyLabel>;


export default meta;
type Story = StoryObj<typeof meta>

export const Basic: Story = {
    args: {
        label: 'Basic label'
    }
}
export const AllCaps: Story = {
    args: {
        label: 'All Caps label',
        allCaps: true
    }
}
export const Secondary: Story = {
    args: {
        label: 'Secondary label',
        size: 'normal',
        color: 'text-secondary'
    }
}
export const Tertiary: Story = {
    args: {
        label: 'Tertiary label',
        size: 'normal',
        color: 'text-tertiary'
    }
}
export const CustomFontColor: Story = {
    args: {
        label: 'Custom font color label',
        size: 'h1',
        fontColor: '#5517ac'
    }
}
export const CustomBackgroundColor: Story = {
    args: {
        label: 'Custom background color label',
        size: 'h1',
        fontColor: 'white',
        backgroundColor: 'black'
    }
}