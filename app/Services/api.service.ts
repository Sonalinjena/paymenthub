import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import * as Notiflix from 'notiflix';
import { Notify } from 'notiflix';
import { BehaviorSubject, catchError, finalize, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private isCollapsedSubject = new BehaviorSubject<boolean>(false);
  isCollapsed$ = this.isCollapsedSubject.asObservable();
  cardDetails: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  constructor(private http: HttpClient) { }


  toggleSidebar() {
    const currentState = this.isCollapsedSubject.value;
    this.isCollapsedSubject.next(!currentState);
  }


  tokenForAdmin(username: any, password: any) {
    // const body = new HttpParams()
    //   .set('grant_type', 'password')
    //   .set('username', username)
    //   .set('password', password);

    const body = {
      'grant_type': 'password',
      'username': username,
      'password': password
    }

    return this.http
      .post(environment.tokenApi, body, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Basic ${environment.token}`,
          'Geo-Location': 'eyJkZXZpY2UiOiJXRUIiLCJsYXRpdHVkZSI6MjAuMzQxOTkzMywibG9uZ2l0dWRlIjo4NS44MDYyMTk2LCJjaXR5IjoiQmh1YmFuZXNod2FyIiwiY291bnRyeSI6IkluZGlhIiwiY29udGluZW50IjoiQXNpYSJ9'

        },
      })
      .pipe(finalize(() => Notiflix.Loading.remove()));
  }


  fetchAllFee() {
    return this.http
      .get(`${environment.baseAuth}/${environment.endpoints.fetch_all_fee}`)
      .pipe(
        catchError((error) => {
          console.log(error);

          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }

  rentalReport() {
    return this.http
      .get(`${environment.baseNoAuth}/${environment.endpoints.rental_report}`)
      .pipe(
        catchError((error) => {
          console.log(error);

          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }
  fetchAllProgram() {
    const admin = sessionStorage.getItem('admin')

    const params = new HttpParams()
      .set('adminName', admin || '');

    return this.http
      .get(`${environment.baseAuth}/${environment.endpoints.fetch_program}/${admin}`)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }

  fetchAllMcc() {

    const token = '{"redirectUri":"null","privileges":["133","134","131","130","530","121","505","500","KYC_ONBOARD","RETAILER_BLOCK_UNBLOCK","RETAILER_CRUD","MASTER_DISTRIBUTOR_BLOCK_UNBLOCK","DISTRIBUTOR_BLOCK_UNBLOCK","DISTRIBUTOR_CRUD","ROLE_MANAGEMENT","MASTER_DISTRIBUTOR_CRUD","DEVICE_MANAGEMENT","KYC_UPDATE","PLAN_MANAGEMENT_VIEW","PLAN_MANAGEMENT_CRUD"],"bankCode":"nsdlma","passwordResetRequiredReason":"Your Password is 2 month(s) old. For your account security we recommend you to change your password.","user_name":"nsdlmaadmin","mobileNumber":9348200271,"created":1744885430946,"parentUserName":"","type":null,"authorities":["ROLE_ADMIN"],"client_id":"nsdl-ma-oauth2-client","adminName":"nsdlmaadmin","isPasswordResetRequired":"false","scope":["read","write"],"userType":"TRANSACTIONAL","exp":1744887230,"jti":"QAnZG-AuMVED_14RYRFPrUU5SZ4","is2FA":false}';



    const headers = new HttpHeaders({
      token_properties: `${token}`,
    });

    return this.http
      .get(`${environment.camunda}/${environment.endpoints.fetch_mcc}`, { headers })
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);
          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }


  insertProgram(body: any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.insert_program}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );

  }

  fetchFeeByMcc(body: any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.fetch_fee_by_mcc}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );

  }

  insertFee(body: any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.insert_fee}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );

  }

  preAuth(body: any, headersData: any) {
    const headers = new HttpHeaders(headersData);

    return this.http
      .post(`${environment.baseNoAuth}/${environment.endpoints.pre_auth}`, body, { headers })
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );

  }

  //single fee map
  mapFee(body: any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.single_fee_map}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );

  }


  paymentCapture(body: any, headersData: any) {
    const headers = new HttpHeaders(headersData);

    return this.http
      .post(`${environment.baseNoAuth}/${environment.endpoints.payment_capture}`, body, { headers })
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }

  editFee(body: any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.update_fee}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );

  }

  deleteFee(body: any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.delete_fee}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );

  }

  //fetch prog by category
  fetchProgramsByCategory(category: string) {
    return this.http
      .get(`${environment.baseNoAuth}/${environment.endpoints.fetch_programs_by_category}/${category}`)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            "An unexpected error occurred. Please try again.";

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }

  //fetchAllrental
  fetchAllRental() {
    return this.http
      .get(`${environment.baseNoAuth}/${environment.endpoints.fetchall_rental}`)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            "An unexpected error occurred. Please try again.";

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }

  //admin prog fetch

  fetchAllProgramByAdmin() {
    const admin = sessionStorage.getItem('admin');
    return this.http
      .get(`${environment.baseAuth}/${environment.endpoints.admin_prog_fetch}/${admin}`)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            "An unexpected error occurred. Please try again.";

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }


  //fetch prog category
  fetchAllProgramCategory() {
    return this.http
      .get(`${environment.baseAuth}/${environment.endpoints.fetch_prog_category}`)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }

    unmapProgram(body:any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.unmap_prog}`,body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }




  // merchant mgmt apis
  fetchAllMerchantDetails() {
    return this.http
      .get(`${environment.baseNoAuth}/${environment.endpoints.fetch_all_merchant_details}`)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }
  //fetch fee by mid
  fetchFeeByMid(body: any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.fetch_fee_by_mid}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }


  //fetch mcc details
  fetchAllMccDetails() {
    return this.http
      .get(`${environment.baseNoAuth}/${environment.endpoints.fetch_mcc_details}`)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }


  //Reports Section
  fetchSettlementReports() {
    return this.http
      .get(`${environment.baseAuth}/${environment.endpoints.fetch_all_settlement_reports}`)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }

  //Rental Section
  createRental(body: any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.create_rental}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );

  }

  //program config
  program_config(body: any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.program_config}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }





  //payment

  decideGateway(body: any) {
    return this.http
      .post(`${environment.baseAuth}/${environment.endpoints.decide_gateway}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);
          Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }


  //get form schema
  getFormSchema(taskId: any, body: any) {
    return this.http
      .post(`${environment.baseAauthCamunda}/${environment.endpoints.get_form_schema}/${taskId}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            "An unexpected error occurred. Please try again.";

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }

  //start process Instance
  // startProcessInstance
  startProcessInstance(body: any) {
    return this.http
      .post(`${environment.baseAauthCamunda}/${environment.endpoints.start_process}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            'An unexpected error occurred. Please try again.';

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }


  /*----merchant_onboard---*/
  searchProcessInstance(body: any) {
    return this.http
      .post(`${environment.baseAauthCamunda}/${environment.endpoints.search_process_instance}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            "An unexpected error occurred. Please try again.";

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }

  /*--complete tasks --*/
  completeTasks(taskId: any, body: any) {
    return this.http
      .post(`${environment.baseAauthCamunda}/${environment.endpoints.complete_task}/${taskId}`, body)
      .pipe(
        catchError((error) => {
          const errorMessage =
            error.error?.statusDesc ||
            "An unexpected error occurred. Please try again.";

          //Notify.failure(errorMessage);

          return throwError(() => new Error(JSON.stringify(error.error)));
        })
      );
  }

}

