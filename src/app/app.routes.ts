import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { BehindScenesComponent } from './pages/behind-scenes/behind-scenes.component';
import { AboutComponent } from './pages/about/about.component';
import { ManifestComponent } from './pages/manifest/manifest.component';
import { InfospaceComponent } from './pages/infospace/infospace.component';
import { VisualizationComponent } from './pages/visualization/visualization.component';
import { MyMoveComponent } from './pages/my-move/my-move.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'manifest', component: ManifestComponent },
  { path: 'my-move', component: MyMoveComponent },
  { path: 'behind-scenes', component: BehindScenesComponent },
  { path: 'infospace', component: InfospaceComponent },
  { path: 'visualization', component: VisualizationComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];
