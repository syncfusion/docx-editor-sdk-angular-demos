import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

// Syncfusion
import { DocumentEditorSampleModule } from '../document-editor/document-editor.module';

const appRoutes: any = [
    { path: 'document-editor', loadChildren: DocumentEditorSampleModule }
];


@NgModule({
    imports: [
        DocumentEditorSampleModule,
        RouterModule.forRoot(appRoutes)
    ],
    declarations: [
    ],
    exports: [
        RouterModule,
    ]
})
export class SBRoutingModule { }