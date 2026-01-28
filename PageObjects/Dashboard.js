export class Dashboard {
    constructor(page) {
      this.page = page;
      this.sidenav = page.locator("a.oxd-main-menu-item");
      this.list = page.getByRole('list', { has: page.locator('ul.oxd-main-menu') });
  
      // Correctly initialize the Map with an array of key-value pairs
      this.map = new Map([
        ['Admin', 0],
        ['PIM', 1],
        ['Leave', 2],
        ['Time', 3],
        ['Recruitment', 4],
        ['My Info', 5],
        ['Performance', 6],
        ['Dashboard', 7],
        ['Directory', 8],
        ['Maintenance', 9],
        ['Claim', 10],
        ['Buzz', 11]
      ]);
    }
  
    async selectOption(option) {
      await this.list.locator('a', { hasText: option }).click()
      await this.page.pause()
      // Use for...of loop to iterate over the map entries
      //   for (const [key, value] of this.map.entries()) {
      //     if (key.includes(option)) {
  
      //     //   console.log(this.map.get(key)); // Corrected to use this.map.get(key)
      //     //   await this.sidenav.nth(value).click(); // Use the value directly
      //       break; // Exit the loop after finding the option
      //     }
      //   }
    }
  }
  