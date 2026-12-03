import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { ToolbarService, DocumentEditorContainerComponent, RibbonService, DocumentEditorContainerModule } from '@syncfusion/ej2-angular-documenteditor';
import { TitleBar } from './title-bar';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import {
    insertTemplates_Initial,
    insertTemplates_CoverPage,
    insertTemplates_Acceptance,
    insertTemplates_Confidentiality,
    insertTemplates_IntellectualProp,
    insertTemplates_Warranty,
    insertTemplates_ServiceLevels,
    insertTemplates_ChangeControl,
    insertTemplates_SLATargets
} from './data';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-angular-popups';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DialogModule, DialogComponent } from '@syncfusion/ej2-angular-popups';
import { ListViewModule, ListViewComponent } from '@syncfusion/ej2-angular-lists';
import { DocumentEditorContainerAllModule } from '@syncfusion/ej2-angular-documenteditor';

/**
 * Insert Templates Component
 */
@Component({
    selector: 'control-content',
    templateUrl: 'insert-templates.html',
    encapsulation: ViewEncapsulation.None,
    providers: [ToolbarService, RibbonService],
    standalone: true,
    imports: [DocumentEditorContainerAllModule, DocumentEditorContainerModule, ListViewModule, DialogModule, ButtonModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class InsertTemplatesComponent {
    public hostUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    public viewTemplateName: string = 'Preview Template';

    @ViewChild('documenteditor_default')
    public container: DocumentEditorContainerComponent;
    @ViewChild('viewContainer')
    public viewContainer: DocumentEditorContainerComponent;
    @ViewChild('listView')
    public listView: ListViewComponent;
    @ViewChild('dialog')
    public dialog: DialogComponent;
    public culture: string = 'en-US';
    titleBar: TitleBar;
    public isDialogOpen: boolean = false;

    public fileMenuItems: any = [
        'New',
        'Open',
        {
            text: 'Export',
            id: 'custom_item',
            iconCss: 'e-icons e-export',
            items: [
                { id: 'sfdt', text: 'Syncfusion Document Text (*.sfdt)' },
                { id: 'docx', text: 'Word Document (*.docx)' },
                { id: 'dotx', text: 'Word Template (*.dotx)' },
                { id: 'text', text: 'Plain Text (*.txt)' },
                { id: 'pdf', text: 'PDF (*.pdf)' },
                { id: 'html', text: 'HyperText Markup Language (*.html)' },
                { id: 'rtf', text: 'Rich Text Format (*.rtf)' },
                { id: 'md', text: 'Markdown (*.md)' },
                { id: 'odt', text: 'OpenDocument Text (*.odt)' },
                { id: 'wordml', text: 'Word XML Document (*.xml)' }
            ],
        },
        'Print',
    ];

    public templateListData: { [key: string]: Object }[] = [
        {
            text: 'Cover Page',
            description: 'Provides the key details of the agreement.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 1,
            SfdtObject: insertTemplates_CoverPage
        },
        {
            text: 'Acceptance',
            description: 'Defines the criteria for deliverable acceptance.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 2,
            SfdtObject: insertTemplates_Acceptance
        },
        {
            text: 'Confidentiality & Data Protection',
            description: 'Governs confidential information, privacy, and data security requirements.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 3,
            SfdtObject: insertTemplates_Confidentiality
        },
        {
            text: 'Intellectual Property',
            description: 'Establishes ownership of intellectual property rights.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 4,
            SfdtObject: insertTemplates_IntellectualProp
        },
        {
            text: 'Warranty & Liability',
            description: 'Outlines warranty obligations and liability limitations.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 5,
            SfdtObject: insertTemplates_Warranty
        },
        {
            text: 'Service Levels',
            description: 'Defines agreed service performance standards.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 6,
            SfdtObject: insertTemplates_ServiceLevels
        },
        {
            text: 'Change Control & Subcontracting',
            description: 'Governs project changes and subcontracting arrangements.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 7,
            SfdtObject: insertTemplates_ChangeControl
        },
        {
            text: 'SLA Targets',
            description: 'Specifies service response and resolution commitments.',
            category: 'Drag or click the template to insert.',
            htmlAttributes: { draggable: true },
            id: 8,
            SfdtObject: insertTemplates_SLATargets
        }
    ];

    public getSfdtObjectByText(searchText: string): Object {
        for (let i: number = 0; i < this.templateListData.length; i++) {
            if (this.templateListData[i]['text'] === searchText) {
                return this.templateListData[i]['SfdtObject'];
            }
        }
        return null;
    }

    public getSfdtObjectById(id: string | number): Object {
        for (let i: number = 0; i < this.templateListData.length; i++) {
            if (this.templateListData[i]['id'].toString() === id.toString()) {
                return this.templateListData[i]['SfdtObject'];
            }
        }
        return null;
    }

    public openDoc(fragmentName: string): void {
        let sfdtObj: Object = this.getSfdtObjectByText(fragmentName);
        if (!sfdtObj) {
            return;
        }
        this.viewTemplateName = fragmentName;
        this.isDialogOpen = true;
        setTimeout((): void => {
            if (this.viewContainer && this.viewContainer.documentEditor) {
                this.viewContainer.documentEditor.open(JSON.stringify(sfdtObj));
                this.viewContainer.documentEditor.resize();
            }
        });
        this.dialog.show();
    }

    public dialogOpen(): void {
        this.isDialogOpen = true;
        setTimeout((): void => {
            if (this.viewContainer && this.viewContainer.documentEditor) {
                this.viewContainer.documentEditor.resize();
            }
        });
    }

    public dialogClose(): void {
        this.isDialogOpen = false;
    }

    public closeDialog(): void {
        this.isDialogOpen = false;
    }

    public pasteSfdt(idOrText: string | number): void {
        if (!this.container) {
            return;
        }
        let sfdtObj: Object = this.getSfdtObjectById(idOrText);
        if (!sfdtObj) {
            sfdtObj = this.getSfdtObjectByText(idOrText.toString());
        }
        if (sfdtObj != null) {
            this.container.documentEditor.editor.paste(JSON.stringify(sfdtObj));
            this.container.documentEditor.focusIn();
        }
        // Clear selection so drop position becomes the active cursor.
        if (this.listView) {
            this.listView.selectItem(undefined);
        }
    }

    public onCreate(): void {
        let titleBarElement: HTMLElement = document.getElementById('default_title_bar');
        this.titleBar = new TitleBar(titleBarElement, this.container.documentEditor, true);
        this.container.documentEditor.open(JSON.stringify(insertTemplates_Initial));
        this.container.documentEditor.documentName = 'Insert Templates';
        this.container.documentEditorSettings.showRuler = true;
        this.titleBar.updateDocumentTitle();
        this.titleBar.showButtons(false);

        let listDivElement: HTMLElement = document.getElementById('listView');
        if (listDivElement) {
            listDivElement.addEventListener('click', (e: MouseEvent) => {
                let target: HTMLElement = e.target as HTMLElement;
                let button: HTMLElement = target.closest('.e-de-view-btn') as HTMLElement;
                if (button) {
                    e.stopPropagation();
                    e.preventDefault();
                    let id: string = button.getAttribute('data-id');
                    for (let i: number = 0; i < this.templateListData.length; i++) {
                        if (this.templateListData[i]['id'].toString() === id) {
                            this.openDoc(this.templateListData[i]['text'] as string);
                            break;
                        }
                    }
                }
                else {
                    let docRow: HTMLElement = target.closest('.doc-row') as HTMLElement;
                    if (docRow) {
                        e.stopPropagation();
                        e.preventDefault();
                        let id: string = docRow.getAttribute('data-id');
                        for (let i: number = 0; i < this.templateListData.length; i++) {
                            if (this.templateListData[i]['id'].toString() === id) {
                                this.pasteSfdt(this.templateListData[i]['id'] as number);
                                break;
                            }
                        }
                    }
                }
            });
            listDivElement.addEventListener('dragstart', (event: DragEvent) => {
                let target: HTMLElement = event.target as HTMLElement;
                let fragmentName: string = target.innerText.split('\n')[0];
                if (fragmentName) {
                    event.dataTransfer.setData('Text', fragmentName);
                    target.classList.add('de-drag-target');
                }
            });
            document.getElementById('container').addEventListener('dragover', (event: DragEvent) => {
                event.preventDefault();
            });
            document.getElementById('container').addEventListener('drop', (e: DragEvent) => {
                let fragmentName: string = e.dataTransfer.getData('Text');
                this.container.documentEditor.selection.select({
                    x: e.offsetX,
                    y: e.offsetY,
                    extend: false,
                });
                for (let i: number = 0; i < this.templateListData.length; i++) {
                    if (this.templateListData[i]['text'] === fragmentName) {
                        this.pasteSfdt(this.templateListData[i]['id'] as number);
                        break;
                    }
                }
            });
            document.addEventListener('dragend', (event: DragEvent) => {
                let target: HTMLElement = event.target as HTMLElement;
                if (target && target.classList.contains('de-drag-target')) {
                    target.classList.remove('de-drag-target');
                }
            });
        }
    }

    public onDocumentChange(): void {
        if (!isNullOrUndefined(this.titleBar)) {
            this.titleBar.updateDocumentTitle();
        }
        this.container.documentEditor.focusIn();
    }

    public fileMenuItemClick(args: any): void {
        if (args.item.id) {
            let value: string = args.item.id;
            let sampleName: string = this.container.documentEditor.documentName === '' ? 'sample' : this.container.documentEditor.documentName;
            switch (value) {
                case 'docx':
                    this.container.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    this.container.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    this.container.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    this.container.documentEditor.save(sampleName, 'Dotx');
                    break;
                case 'pdf':
                    this.formatSave('Pdf');
                    break;
                case 'html':
                    this.formatSave('Html');
                    break;
                case 'odt':
                    this.formatSave('Odt');
                    break;
                case 'md':
                    this.formatSave('Md');
                    break;
                case 'rtf':
                    this.formatSave('Rtf');
                    break;
                case 'wordml':
                    this.formatSave('Xml');
                    break;
            }
        }
    }

    public formatSave(type: string): void {
        createSpinner({
            target: document.getElementById('container'),
        });
        showSpinner(document.getElementById('container'));
        let format: string = type;
        let url: string = this.container.documentEditor.serviceUrl + 'Export';
        let http: XMLHttpRequest = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt: Object = {
            Content: this.container.documentEditor.serialize(),
            Filename: this.container.documentEditor.documentName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData: Blob = http.response;
                let blobUrl: string = URL.createObjectURL(responseData);
                let downloadLink: HTMLAnchorElement = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = this.container.documentEditor.documentName + '.' + format.toLowerCase();
                document.body.appendChild(downloadLink);
                hideSpinner(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            } else {
                console.error('Request failed with status:', http.status);
                hideSpinner(document.getElementById('container'));
            }
        };

        http.send(JSON.stringify(sfdt));
    }
}
