import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button, ButtonLink } from "../src";

const meta = { title: "Portfolio/Composants" } satisfies Meta;
export default meta;
function preview(theme: "light" | "dark") {
  return <section data-ds-theme={theme} style={{ background: "var(--ds-background)", padding: 24, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
    <ButtonLink href="#projets">Voir mes projets</ButtonLink>
    <ButtonLink variant="secondary" href="#parcours">Voir mon parcours</ButtonLink>
    <Button>Confirmer</Button><Button disabled>Indisponible</Button><Badge>Next.js</Badge>
  </section>;
}
export const Clair: StoryObj = { render: () => preview("light") };
export const Sombre: StoryObj = { render: () => preview("dark") };

export const Action: StoryObj<typeof Button> = {
  args: { children: "Confirmer", variant: "primary", disabled: false },
  argTypes: {
    children: { control: "text" },
    variant: { control: "radio", options: ["primary", "secondary"] },
    disabled: { control: "boolean" },
  },
  render: (args) => <Button {...args} />,
};
