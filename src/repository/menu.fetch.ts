import { Menu } from "../model/menu.entity";
import { MENU_LIST } from "./menu.list";
import { MenuRepository } from "./menu.repository";

export class MenuFetch implements MenuRepository {
  private menu: Menu[] = MENU_LIST;
  findName(name: string): Menu | undefined {
    return this.menu.find((n) => n.name === name);
  }
}
