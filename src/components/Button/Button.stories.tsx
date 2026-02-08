import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

// Meta: Configuración general del componente en Storybook
const meta: Meta<typeof Button> = {
  // Título en el sidebar: Components > Button
  title: "Components/Button",

  // El componente que estamos documentando
  component: Button,

  // Genera documentación automática de las props
  tags: ["autodocs"],

  // Controles del panel de Storybook (para jugar con las props)
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost"],
      description: "Variante visual del botón",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Tamaño del botón",
    },
    isLoading: {
      control: "boolean",
      description: "Estado de carga",
    },
    disabled: {
      control: "boolean",
      description: "Estado deshabilitado",
    },
    fullWidth: {
      control: "boolean",
      description: "Ancho completo",
    },
    children: {
      control: "text",
      description: "Contenido del botón",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// ====== VARIANTES ======

export const Primary: Story = {
  args: {
    children: "Botón primario",
    variant: "primary",
  },
};

export const Secondary: Story = {
  args: {
    children: "Botón secundario",
    variant: "secondary",
  },
};

export const Outline: Story = {
  args: {
    children: "Botón outline",
    variant: "outline",
  },
};

export const Ghost: Story = {
  args: {
    children: "Botón ghost",
    variant: "ghost",
  },
};

// ====== TAMAÑOS ======

export const Small: Story = {
  args: { children: "Pequeño", size: "sm" },
};

export const Medium: Story = {
  args: { children: "Mediano", size: "md" },
};

export const Large: Story = {
  args: { children: "Grande", size: "lg" },
};

// ====== ESTADOS ======

export const Disabled: Story = {
  args: {
    children: "Deshabilitado",
    disabled: true,
  },
};

export const Loading: Story = {
  args: {
    children: "Guardar",
    isLoading: true,
    loadingText: "Guardando...",
  },
};

export const FullWidth: Story = {
  args: {
    children: "Ancho completo",
    fullWidth: true,
  },
};

// ====== HISTORIA COMPUESTA ======
// Muestra múltiples variantes juntas para comparar

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
      <Button>Normal</Button>
      <Button disabled>Disabled</Button>
      <Button isLoading>Loading</Button>
    </div>
  ),
};
