import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgxSonnerToaster } from "ngx-sonner";

@Component({
  selector: 'app-header-chef',
  imports: [RouterLink, RouterLinkActive, NgClass, RouterOutlet, NgxSonnerToaster],
  templateUrl: './header-chef.html',
  styles: ``,
})
export class HeaderChef {

}
