import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgClass } from '@angular/common';
import { NgxSonnerToaster } from "ngx-sonner";

@Component({
  selector: 'app-header-secretaire',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass, RouterOutlet, NgxSonnerToaster],
  templateUrl: './header-secretaire.html'
})
export class HeaderSecretaire {}
