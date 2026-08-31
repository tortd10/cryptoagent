import { GridStack } from "gridstack";
import "gridstack/dist/gridstack.min.css";

const gridElement = document.querySelector("#dashboard-grid");

if (gridElement) {
  const grid = GridStack.init(
    {
      column: 12,
      cellHeight: 80,
      margin: 8,

      float: false,

      // Permite mover widgets
      draggable: {
        handle: ".widget-header",
      },

      // Permite cambiar su tamaño
      resizable: {
        handles: "all",
      },

      // Evita que sean demasiado pequeños
      minRow: 1,
    },
    gridElement
  );

  // Cuando el usuario mueve o redimensiona un widget
  grid.on("change", (event, items) => {
    console.log("Dashboard actualizado:", items);
  });
}