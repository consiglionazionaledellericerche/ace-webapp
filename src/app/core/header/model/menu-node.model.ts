import { MenuItem } from "./menuitem.model";

export interface MenuNodeModel {
  name: string;
  
  icon: string;

  /**
   * Children of the node.
   * @returns {MenuNodeModel[]}
   */
  getChildren(): MenuNodeModel[];

  /**
   * Indica se il nodo è attivo
   */
  isActive(): boolean;

  /**
   * Indica se il nodo è una foglia (MenuItem)
   */
  isLeaf(): boolean;
}