import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';
import { ApprovalFormComponent } from '../Dialogs/approval-form/approval-form.component';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-merchant-approval',
  templateUrl: './merchant-approval.component.html',
  styleUrls: ['./merchant-approval.component.scss']
})
export class MerchantApprovalComponent implements OnInit {
  processInstances: any;
  userTaskData: any[] = [];
  userTaskDataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  taskId: any;
  constructor(private dialog: MatDialog, private service: ApiService, private cryptoService: CryptoEncodeService) { }

  ngOnInit(): void {
    this.searchProcessInstance();
  }
  // taskColumns: string[] = [
  //   'processInstanceKey',
  //   'name',
  //   'elementId',
  //   'assignee',
  //   'state',
  //   'creationDate',
  //   'action'
  // ];

  taskColumns: string[] = [
    'merchantId',
    'applicationId',
    'name',
    'email',
    'appnStatus',
    'createdDate',
    'action'
  ];


  // processUserTaskResponse(apiResponse: any) {
  //   if (apiResponse?.items?.length) {

  //     this.userTaskData = apiResponse.items.flatMap((item: any) => {

  //       const tasks = item.userTasks || [];

  //       return tasks.map((task: any) => ({
  //         ...task,
  //         processInstanceKey: item.processDetail?.processInstanceKey || null
  //       }));

  //     });

  //     console.log(this.userTaskData, "userData");

  //     this.userTaskDataSource = new MatTableDataSource(this.userTaskData);
  //     setTimeout(() => {
  //       this.userTaskDataSource.paginator = this.paginator;
  //     });

  //   } else {
  //     this.userTaskData = [];
  //     // this.userTaskDataSource = new MatTableDataSource([]);
  //   }
  // }

  openForm(task: any) {
    console.log("Selected Task:", task);

    const processInstanceKey = task.processInstanceKey;
    const userTaskKey = task._rawTask.userTaskKey;
    const formKey = task.formKey;

    const payload = {
    };

    Notiflix.Loading.dots("Fetching Merchant Details...", {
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

    this.service.getFormSchema(userTaskKey, requestPayload).subscribe({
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

          if (res.form) {
            this.taskId = res?.items?.userTasks?.[0]?.userTaskKey;
            this.dialog.open(ApprovalFormComponent, {
              width: "640px",
              data: {
                formSchema: res.form,
                processInstanceKey: processInstanceKey,
                userTaskKey: userTaskKey,
                completeData: res
              }
            });
            Notiflix.Loading.remove();

          } else {
            Notiflix.Notify.failure(res.statusDesc || "Failed to start process");
            Notiflix.Loading.remove();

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

processUserTaskResponse(apiResponse: any) {
  if (apiResponse?.items?.length) {

    this.userTaskData = apiResponse.items.flatMap((item: any) => {
      const processDetail = item.processDetail || {};
      const processVariables = item.processVariables || {};
      const personalInfo = processVariables.personalInfo || {};
      const tasks = item.userTasks || [];
      

      return tasks.map((task: any) => ({
        merchantId: processVariables.merchantId || '-',
        applicationId: processDetail.processInstanceKey || '-',
        name: personalInfo.name || '-',
        email: personalInfo.email || '-',
        appnStatus: task.state || '-',
        createdDate: task.creationDate || null,

        // keep raw references for action / navigation
        _rawTask: task,
        _processDetail: processDetail,
        _processVariables: processVariables
      }));
    });

    console.log(this.userTaskData, 'userData');

    this.userTaskDataSource = new MatTableDataSource(this.userTaskData);

    setTimeout(() => {
      this.userTaskDataSource.paginator = this.paginator;
    });

  } else {
    this.userTaskData = [];
    // this.userTaskDataSource = new MatTableDataSource([]);
  }
}




  searchProcessInstance() {

    Notiflix.Loading.standard("Searching...");

    // const body = {
    //   processSearchQuery: {
    //     filter: {
    //       processDefinitionId: {
    //         $eq: "merchant_onboarding"
    //       },
    //       variables: [
    //         {
    //           name: "isApplied",
    //           value: { $eq: true }
    //         }
    //       ]
    //     },
    //     sort: [
    //       {
    //         field: "startDate",
    //         order: "DESC"
    //       }
    //     ],
    //     page: {
    //       limit: 20
    //     }
    //   }
    // };

    const body =
    {
      "processSearchQuery": {
        "filter": {
          "processDefinitionId": {
            "$eq": "merchant_onboarding"
          },
          "variables": [
            {
              "name": "isApplied",
              "value": {
                "$eq": true
              }
            }
          ]
        },
        "sort": [
          {
            "field": "startDate",
            "order": "DESC"
          }
        ]
        // "page": {
        //   "limit": 20
        // }
      },
      "fetchVariables": [
        "personalInfo",
        "merchantId",
        "processId"
      ]
    }
    const encryptionKey = this.cryptoService.encryptionKey;

    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(body),
      encryptionKey
    );

    this.service.searchProcessInstance({ RequestData: encryptedBody }).subscribe({
      next: (encryptedResponse: any) => {
        Notiflix.Loading.remove();

        if (!encryptedResponse?.ResponseData) {
          return Notiflix.Notify.failure("Invalid encrypted response");
        }

        try {
          const decrypted = this.cryptoService.decryptResponse(
            encryptedResponse.ResponseData,
            encryptionKey
          );

          const parsed = JSON.parse(decrypted);

          if (parsed.status === "01") {
            this.processInstances = parsed.items || [];
            this.processUserTaskResponse(parsed);
            // Notiflix.Notify.success(parsed.message || "Process fetched successfully!");

          } else {
            Notiflix.Notify.failure(parsed.message || "Failed to fetch process instances");
          }

        } catch (err) {
          console.error("Processing error:", err);
          Notiflix.Notify.failure("Error processing response data");
        }
      },

      error: (err) => {
        Notiflix.Loading.remove();
        console.error("API Error:", err);
        Notiflix.Notify.failure("Failed to search process instances");
      }
    });

  }


}
