
import { AfterViewInit, Component, Inject, OnInit, ViewEncapsulation } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http'; // Import HttpClient
import { Form } from '@bpmn-io/form-js';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-approval-form',
  templateUrl: './approval-form.component.html',
  styleUrls: ['./approval-form.component.scss'],
  // Encapsulation: None is often needed to style dynamic content libraries like bpmn-js
  encapsulation: ViewEncapsulation.None
})
export class ApprovalFormComponent implements OnInit, AfterViewInit {

  taskId: any;
  formInstance: any;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<ApprovalFormComponent>,
    private service: ApiService,
    private cryptoService: CryptoEncodeService,
    private http: HttpClient // Inject HttpClient
  ) { }

  // ngOnInit(): void {
  //   console.log(this.data,"data");

  //   const container = document.querySelector('#dynamic-form-container');

  //   const form = new Form({
  //     container: container
  //   });

  //   // Import the schema
  //   form.importSchema(this.data.formSchema).then(() => {
  //     form.on('submit', (event: { data: any, errors: any }) => {
  //       if (Object.keys(event.errors).length === 0) {
  //         // this.approveMerchant(event.data);
  //       }
  //     });

  //   }).catch((err: any) => {
  //     console.error('Failed to render form', err);
  //   });
  // }

  // ngOnInit(): void {
  //     const processVars = this.data.completeData.processVariables || {};
  //     const personalInfo = processVars.personalInfo || {};
  //     const programSelector = processVars.programSelector || {};
  //     const programmeList = processVars.programmeList || {};
  //     const mccCodeList = processVars.mccCodeList || [];

  //     console.log('=== FORM DATA DEBUG ===',this.data.completeData);
  //     console.log('Personal Info:', personalInfo);
  //     console.log('Program Selector:', programSelector);
  //     console.log('Programme List:', programmeList);
  //     console.log('MCC List:', mccCodeList);

  //     const container = document.querySelector('#dynamic-form-container');

  //     this.formInstance = new Form({
  //       container: container
  //     });

  //     // Import the BPMN schema
  //     this.formInstance.importSchema(this.data.formSchema)
  //       .then(() => {
  //         console.log('Schema imported successfully');

  //         // IMPORTANT: Set the data AFTER a small delay to ensure form is fully rendered
  //         setTimeout(() => {
  //           // Set the submission with proper structure
  //           this.formInstance.submission = {
  //             data: {
  //               personalInfo: personalInfo,
  //               programSelector: programSelector
  //             }
  //           };

  //           console.log('Submission set:', this.formInstance.submission);

  //           // Trigger form refresh to show the data
  //           this.formInstance.triggerRedraw();
  //         }, 100);

  //         // Handle submit
  //         this.formInstance.on('submit', (submission: any) => {
  //           console.log('Form submitted:', submission);
  //           this.approveMerchant(submission.data);
  //         });

  //         // Remove branding
  //         setTimeout(() => {
  //           const logos = document.querySelectorAll('.bjs-powered-by, a[href*="bpmn.io"]');
  //           logos.forEach(logo => logo.remove());
  //         }, 200);
  //       })
  //       .catch((err:any) => {
  //         console.error("Form render error:", err);
  //         Notiflix.Notify.failure('Failed to load form');
  //       });
  //   }

  ngOnInit(): void {
    // 1. Get the raw data
    const processVars = this.transformProcessVariables(this.data.completeData.processVariables || []);

    // 2. Prepare the single data object
    // "personalInfo" maps to the fields.
    // "programmeList" and "mccCodeList" map to the dropdown expressions.
    const formData = {
      personalInfo: processVars.personalInfo || {},
      programSelector: processVars.programSelector || {},
      programmeList: processVars.programmeList || {},
      mccCodeList: processVars.mccCodeList || []
    };

    console.log('=== PATCHING FORM DATA ===', formData);

    const container = document.querySelector('#dynamic-form-container');

    // 3. Initialize Form (Container only)
    this.formInstance = new Form({
      container: container
    });

    // 4. Import Schema AND Data together
    // format: importSchema(schema, data)
    this.formInstance.importSchema(this.data.formSchema, formData)
      .then(() => {
        console.log('Form rendered with data successfully');

        // 5. Attach Event Listeners
        this.formInstance.on('submit', (event: { data: any, errors: any }) => {
          // Note: 'event' contains { data, errors }
          if (Object.keys(event.errors).length === 0) {
            console.log('Form submitted:', event.data);
            this.approveMerchant(event.data);
          } else {
            console.warn('Form validation errors:', event.errors);
          }
        });

        // 6. Cleanup Branding
        const logos = document.querySelectorAll('.bjs-powered-by, a[href*="bpmn.io"]');
        logos.forEach(logo => logo.remove());

      })
      .catch((err: any) => {
        console.error("Form render error:", err);
        Notiflix.Notify.failure('Failed to load form');
      });
  }
  transformProcessVariables(vars: any): any {
    if (Array.isArray(vars)) {
      const dataObject: any = {};
      vars.forEach((v: any) => {
        dataObject[v.name || v.key] = v.value;
      });
      return dataObject;
    }
    return vars || {};
  }

  ngAfterViewInit(): void {
    const logo = document.querySelector('.bjs-powered-by');
    if (logo) logo.remove();
  }


  approveMerchant(formData: any) {
    Notiflix.Loading.dots("Approving...", {
      backgroundColor: "rgba(0,0,0,0.8)",
      svgColor: "#3893da",
    });

    const payload = {}
    const encryptionKey = this.cryptoService.encryptionKey;
    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(payload),
      encryptionKey
    );

    const requestPayload = {
      RequestData: encryptedBody
    };

    this.service.completeTasks(this.data.userTaskKey, requestPayload).subscribe({
      next: (encryptedResp: any) => {
        try {

          //  const decrypted = this.cryptoService.decryptResponse(
          //    encryptedResp.ResponseData,
          //    this.cryptoService.encryptionKey
          //  );

          //  const res = JSON.parse(decrypted);
          //  console.log(res);

          if (encryptedResp.status === '02') {
            Notiflix.Notify.success("Merchant Approved");
            // setTimeout(() => {
            //   window.location.reload();

            // }, 2000);
            this.dialogRef.close();
          }else{
            Notiflix.Notify.warning("Please try again.")
          }
          Notiflix.Loading.remove();

        } catch (err) {
          console.error("Decrypt/Parse Error:", err);
          Notiflix.Loading.remove();
        }
      },

      error: (err) => {
        Notiflix.Loading.remove();
        console.error("API Error:", err);
        Notiflix.Notify.failure("API failed to start the process");
      }
    });
  }


}