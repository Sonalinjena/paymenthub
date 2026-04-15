import { Component, OnInit } from '@angular/core';
import { Form } from '@bpmn-io/form-js';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-merchant-onboard',
  templateUrl: './merchant-onboard.component.html',
  styleUrls: ['./merchant-onboard.component.scss']
})
export class MerchantOnboardComponent implements OnInit {
  taskId: any;
  data:any;

  constructor(private cryptoService: CryptoEncodeService, private service: ApiService) { }

  // ngOnInit(): void {
  //   this.startProcess();
  //   const container = document.getElementById('dialog-form-container');
  //   if (container) container.innerHTML = '';

  //   const form = new Form({
  //     container: '#dialog-form-container',
  //   });

  //   form
  //     .importSchema(this.data.form)
  //     .then(() => {
  //       form.on('submit', (event: { data: any }) => {
  //         console.log('Form was submitted with data:', event.data);
  //         // this.onFormSubmit(event.data, this.data.processInstanceKey);
  //         const logo = document.querySelector('a');
  //         if (logo) logo.remove();
  //       });
  //     })
  //     .catch((err: any) => console.error('Error rendering dialog form:', err));
  // }

  ngOnInit(): void {
     const session = sessionStorage.getItem('CORE_SESSION');
    if (session) {
      const url = `https://los-go.web.app/`;
      window.open(url, '_blank'); 
    }
  }

  startProcess() {

    const payload = {
      "applicationSource": "web",
      "bpmnId": "merchant_onboarding",
    };

    Notiflix.Loading.dots("Starting process...", {
      backgroundColor: "rgba(0,0,0,0.8)",
      svgColor: "#3893da",
    });

    const encryptionKey = this.cryptoService.encryptionKey;
    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(payload),
      encryptionKey
    );

    const requestPayload = {
      RequestData: encryptedBody
    };

    this.service.startProcessInstance(requestPayload).subscribe({
      next: (encryptedResp: any) => {
        try {
          if (!encryptedResp?.ResponseData) {
            Notiflix.Loading.remove();
            Notiflix.Notify.failure("Invalid encrypted response");
            return;
          }

          const decrypted = this.cryptoService.decryptResponse(
            encryptedResp.ResponseData,
            this.cryptoService.encryptionKey
          );

          const res = JSON.parse(decrypted);
          console.log(res);

          if (res.status === "01") {
            this.taskId = res?.items?.userTasks?.[0]?.userTaskKey;
            this.getFormSchema(this.taskId);
          } else {
            Notiflix.Notify.failure(res.statusDesc || "Failed to start process");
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

  //  onFormSubmit(data: any, processInst: any): any {
  //   Notiflix.Loading.standard('Fetching...');

  //   this.apiService.submitFormData(data, processInst).subscribe({
  //     next: (response: any) => {
  //       if (response.status == '01') {
  //         const respData = response.items[0];
  //         if (this.formId === 'teamLeadSelection') {
  //           Notiflix.Notify.success('Form submitted. Process completed.');
  //           Notiflix.Loading.remove();
  //           this.dialogRef.close();

  //           const container = document.getElementById('dialog-form-container');
  //           if (container) {
  //             container.innerHTML = '';
  //           }
  //           return;
  //         }
  //         this.getFormSchema(
  //           respData.processDefinitionKey,
  //           respData.processInstanceKey
  //         );
  //         Notiflix.Loading.remove();
  //       } else {
  //         console.error('Error loading form:');
  //         Notiflix.Loading.remove();
  //         Notiflix.Notify.failure(response.message);
  //       }
  //     },
  //     error: () => {
  //       Notiflix.Loading.remove();
  //     },
  //   });
  // }

  getFormSchema(taskId:any){
    const payload = {
    };

    Notiflix.Loading.dots("Starting process...", {
      backgroundColor: "rgba(0,0,0,0.8)",
      svgColor: "#3893da",
    });

    const encryptionKey = this.cryptoService.encryptionKey;
    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(payload),
      encryptionKey
    );

    const requestPayload = {
      RequestData: encryptedBody
    };

    this.service.getFormSchema(taskId,requestPayload).subscribe({
      next: (encryptedResp: any) => {
        try {
          if (!encryptedResp?.ResponseData) {
            Notiflix.Loading.remove();
            Notiflix.Notify.failure("Invalid encrypted response");
            return;
          }

          const decrypted = this.cryptoService.decryptResponse(
            encryptedResp.ResponseData,
            this.cryptoService.encryptionKey
          );

          const res = JSON.parse(decrypted);
          console.log(res);

          if (res.status === "01") {
            this.taskId = res?.items?.userTasks?.[0]?.userTaskKey;
          } else {
            Notiflix.Notify.failure(res.statusDesc || "Failed to start process");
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
