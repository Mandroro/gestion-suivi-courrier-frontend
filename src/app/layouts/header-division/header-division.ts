import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgxSonnerToaster } from "ngx-sonner";

@Component({
  selector: 'app-header-division',
  imports: [RouterLink, RouterLinkActive, NgClass, RouterOutlet, NgxSonnerToaster],
  templateUrl: './header-division.html',
  styles: ``,
})
export class HeaderDivision {

}
