import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Button } from "./Button";

// "describe" agrupa tests relacionados
describe("Button Component", () => {
  // ====== RENDERIZADO ======

  // "it" define un test individual. El texto describe qué verifica.
  it("renderiza el texto del botón correctamente", () => {
    // PREPARAR: Renderizamos un botón con texto "Guardar"
    render(<Button>Guardar</Button>);

    // VERIFICAR: Buscamos un elemento con texto "Guardar" y verificamos que existe
    expect(screen.getByText("Guardar")).toBeInTheDocument();
  });

  it("renderiza como un elemento <button> HTML", () => {
    render(<Button>Test</Button>);

    // getByRole busca por el rol de accesibilidad.
    // Un <button> tiene rol "button" automáticamente.
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  // ====== INTERACCIÓN ======

  it("ejecuta la función onClick al hacer click", () => {
    // jest.fn() crea una función "espía" que recuerda si fue llamada
    const handleClick = jest.fn();

    render(<Button onClick={handleClick}>Click me</Button>);

    // Simulamos un click
    fireEvent.click(screen.getByRole("button"));

    // Verificamos que la función fue llamada exactamente 1 vez
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("NO ejecuta onClick cuando está disabled", () => {
    const handleClick = jest.fn();

    render(
      <Button disabled onClick={handleClick}>
        Click me
      </Button>,
    );

    // Intentamos hacer click
    fireEvent.click(screen.getByRole("button"));

    // Verificamos que la función NO fue llamada
    expect(handleClick).not.toHaveBeenCalled();
  });

  // ====== ESTADO DISABLED ======

  it("tiene el atributo disabled cuando disabled=true", () => {
    render(<Button disabled>Guardar</Button>);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("tiene aria-disabled cuando disabled=true", () => {
    render(<Button disabled>Guardar</Button>);

    expect(screen.getByRole("button")).toHaveAttribute("aria-disabled", "true");
  });

  // ====== ESTADO LOADING ======

  it("tiene aria-busy=true cuando isLoading=true", () => {
    render(<Button isLoading>Cargando</Button>);

    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
  });

  it("está deshabilitado cuando isLoading=true", () => {
    render(<Button isLoading>Cargando</Button>);

    // Loading implica disabled
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("muestra el loadingText cuando se proporciona", () => {
    render(
      <Button isLoading loadingText="Procesando...">
        Guardar
      </Button>,
    );

    expect(screen.getByText("Procesando...")).toBeInTheDocument();
  });

  // ====== ACCESIBILIDAD ======

  it("es enfocable con teclado", () => {
    render(<Button>Test</Button>);

    const button = screen.getByRole("button");
    button.focus();

    expect(button).toHaveFocus();
  });
});
