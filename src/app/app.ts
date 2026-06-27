import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Root component for AZ-204 Exam Preparation Application
 * 
 * This application demonstrates practical implementation of key Azure services
 * covered in the AZ-204 exam (Azure Developer Associate)
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <div class="app-container">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      min-height: 100vh;
    }

    .app-container {
      width: 100%;
      background: #f5f5f5;
    }
  `]
})
export class App {}
