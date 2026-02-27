import { Menu } from "../model/menu.entity";

export interface MenuRepository {
  findName(name: string): Menu | undefined;
}
