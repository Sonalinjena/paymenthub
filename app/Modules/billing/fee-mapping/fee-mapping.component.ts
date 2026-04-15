import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatStepper } from '@angular/material/stepper';
import { MatTableDataSource } from '@angular/material/table';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-fee-mapping',
  templateUrl: './fee-mapping.component.html',
  styleUrls: ['./fee-mapping.component.scss']
})
export class FeeMappingComponent implements OnInit {

  step1Form!: FormGroup;
  step2Form!: FormGroup;

  mccList: any[] = [];
  merchantList: any[] = [];
  feeList: any[] = [];
  selectedFees: any[] = [];
  showStepper = false;
  feeColumns = [
    'select',
    'fee_name',
    'fee_type',
    'mcc',
    'fee_model',
    'category',
    'program_name',
    'program_code',
    'operation',
    'value',
    'is_gst',
    'gst_value',
    'is_surcharge',
    'transaction_type',
    'time_period',
  ];
  feeDataSource = new MatTableDataSource<any>([]);
  dataSource!: MatTableDataSource<any>;
  planColumns: string[] = [
    'merchant_name',
    'admin_name',
    'mcc',
    'mid',
    'program_name',
    'program_code',
    'fee_name',
    'fee_code',
    'fee_type',
    'fee_model',
    'category',
    'operation',
    'transaction_type',
    'txn_status',
    'value',
    'min_amount',
    'max_amount',
    'currency',
    'is_gst',
    'gst_value',
    'is_surcharge',
    'is_autoapply',
    'time_period',
    'description',
    'created_at',
    'updated_at',
    'status',
    'action',
  ];
  filteredMerchants: any[] = [];
  planSource = new MatTableDataSource<any>([]);
  private _planPaginator!: MatPaginator;
  @ViewChild('planPaginator') set planPaginator(paginator: MatPaginator) {
    if (paginator) {
      this._planPaginator = paginator;
      this.planSource.paginator = paginator; // ✅ auto-assigns whenever it appears
    }
  }
  @ViewChild('feePaginator') feePaginator!: MatPaginator;
  @ViewChild('stepper') stepper!: MatStepper;
  @ViewChild('deleteMerchantFeeDialog') deleteMerchantFeeDialog!: TemplateRef<any>;
  private deleteDialogRef!: MatDialogRef<any>;
  private deleteElement: any;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  admin: string | null;
  originalData: any;
  selectedPrograms: any[] = [];
  pageSize = 5;

  constructor(
    private fb: FormBuilder,
    private service: ApiService,
    private cryptoService: CryptoEncodeService,
    private dialog: MatDialog,

  ) {
    this.admin = sessionStorage.getItem('admin');
    const dashboardData = sessionStorage.getItem('dashboardData');
    const parsed = dashboardData ? JSON.parse(dashboardData) : null;
    const adminName = parsed?.adminName;
    this.admin = adminName;
  }


  ngOnInit() {
    this.step1Form = this.fb.group({
      admin_name: [this.admin, Validators.required],
      merchant_name: ['', Validators.required],
      mcc: ['', Validators.required],
      mid: ['', Validators.required]
    });

    this.step2Form = this.fb.group({
      fees: [[]]
    });


    this.fetchMerchants();

  }
  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.planSource.filter = value;
    if (this.planSource.paginator) {
      this.planSource.paginator.firstPage();
    }
  }
  viewplan() {
    this.showStepper = false;
    this.fetchMerchantFees();
  }
  fetchMerchantFees() {
    const dashboardData = sessionStorage.getItem('dashboardData');
    const parsed = dashboardData ? JSON.parse(dashboardData) : null;
    const adminName = parsed?.adminName;
    const payload = { admin_name: adminName };

    // this.service.fetchMerchantFee(payload).subscribe({
    //   next: (res: any) => {
    //     if (!res) {
    //       // this.show.notify('Empty server response', true, 'danger');
    //       return;
    //     }

    //     if (res.status === 'SUCCESS' && Array.isArray(res.data)) {
    //       // ✅ string not 0
    //       this.planSource.data = res.data; // ✅ assign directly
    //     } else {
    //       // this.show.notify(res.statusDesc || 'Failed to fetch mappings', true, 'danger');
    //     }
    //   },
    //   error: (err: any) => {
    //     // this.show.notify(err?.error?.statusDesc || 'Unable to fetch fee mappings', true, 'danger');
    //   },
    // });
  }

  filterMerchants(event: Event) {
    const value = (event.target as HTMLInputElement).value?.toLowerCase() || '';
    this.filteredMerchants = this.merchantList.filter((m: any) =>
      m.merchantId?.toLowerCase().includes(value),
    );
  }
  closeDeleteDialog() {
    this.deleteDialogRef.close();
  }

  confirmDelete() {
    const payload = {
      fee_code: this.deleteElement.fee_code,
      admin_name: this.deleteElement.admin_name,
      mid: this.deleteElement.mid,
    };

    // this.service.deleteMerchantFee(payload).subscribe({
    //   next: (res: any) => {
    //     if (res?.status === 'SUCCESS') {
    //       this.show.notify(res.statusDesc || 'Deleted successfully!', true, 'success');
    //       this.deleteDialogRef.close();
    //       this.fetchMerchantFees(); // ✅ refresh table
    //     } else {
    //       this.show.notify(res?.statusDesc || 'Delete failed', true, 'danger');
    //     }
    //   },
    //   error: (err: any) => {
    //     this.show.notify(err?.error?.statusDesc || 'Failed to delete', true, 'danger');
    //   },
    // });
  }
  edit(data: any) {
    // const ref = this.dialog.open(EditFee, {
    //   height: '75%',
    //   width: '600px',
    //   maxWidth: '800px',
    //   enterAnimationDuration: '300ms',
    //   exitAnimationDuration: '300ms',
    //   disableClose: true,
    //   data: data,
    //   restoreFocus: false,
    //   autoFocus: false,
    // });
    // ✅ add this
    // ref.afterClosed().subscribe((result: string) => {
    //   if (result === 'refresh') {
    //     this.fetchMerchantFees();
    //   }
    // });
  }
  deleteRow(element: any) {
    this.deleteElement = element; // ✅ store element for confirm
    this.deleteDialogRef = this.dialog.open(this.deleteMerchantFeeDialog, {
      width: '400px',
      disableClose: true,
    });
  }
  onMerchantSelect(merchantId: string) {
    const merchant = this.merchantList.find(m => m.name === merchantId);
    if (!merchant) return;

    this.step1Form.patchValue({
      mcc: merchant.mcc,
      mid: merchant.merchant_id
    });

    this.selectedPrograms = [];

    if (merchant.program_info?.length > 0) {
      merchant.program_info.forEach((info: any) => {
        if (info.programs?.length > 0) {
          this.selectedPrograms.push(...info.programs);
        }
      });
    }
  }

  fetchMerchants() {
    Notiflix.Loading.standard("Fetching Merchant Data...");

    this.service.fetchAllMerchantDetails().subscribe({
      next: (res: any) => {
        Notiflix.Loading.remove();

        if (!res) {
          return Notiflix.Notify.failure("Empty server response");
        }

        // SUCCESS CASE
        if (res.status === 0 && Array.isArray(res.data)) {
          this.merchantList = res.data;
          this.dataSource = new MatTableDataSource(res.data);

          if (this.paginator) {
            this.paginator.firstPage();
            this.dataSource.paginator = this.paginator;
          }

          return;
        }
        Notiflix.Notify.failure(res.statusDesc || "Failed to fetch merchant data");
      },

      error: (err) => {
        Notiflix.Loading.remove();
        console.error("API Error:", err);

        Notiflix.Notify.failure(
          err?.error?.statusDesc || "Unable to fetch merchant data. Try again."
        );
      }
    });
  }




  fetchFeeListByMcc(stepper: MatStepper) {
    const payload: any = {
      mcc: this.step1Form.value.mcc,
      mid: this.step1Form.value.mid
    };
    try {
      const encryptionKey = this.cryptoService.encryptionKey;
      const encryptedPayload = this.cryptoService.encryptRequest(JSON.stringify(payload), encryptionKey);

      this.service.fetchFeeByMcc({ RequestData: encryptedPayload }).subscribe({
        next: (encryptedRes: any) => {
          try {
            if (!encryptedRes?.ResponseData) {
              Notiflix.Notify.failure("Invalid encrypted response");
              return;
            }

            // Decrypt the response
            const decryptedJSON = this.cryptoService.decryptResponse(
              encryptedRes.ResponseData,
              encryptionKey
            );

            const res = JSON.parse(decryptedJSON);
            console.log(res, "fee list");

            if (res.status === "SUCCESS") {
              // Check if both arrays are null or empty
              const hasMappedFees = res.mapped_fees && res.mapped_fees.length > 0;
              const hasUnmappedFees = res.unmapped_fees && res.unmapped_fees.length > 0;

              if (!hasMappedFees && !hasUnmappedFees) {
                Notiflix.Notify.warning("No fees available for this MCC");
                this.feeList = [];
                this.feeDataSource = new MatTableDataSource<any>([]);
                return;
              }

              // Add isMapped flag to each fee
              const mappedFees = (res.mapped_fees || []).map((fee: any) => ({
                ...fee,
                isMapped: true
              }));

              const unmappedFees = (res.unmapped_fees || []).map((fee: any) => ({
                ...fee,
                isMapped: false
              }));

              // Combine both arrays
              this.feeList = [...mappedFees, ...unmappedFees];

              this.feeDataSource = new MatTableDataSource<any>(this.feeList);
              this.feeDataSource.paginator = this.paginator;

              stepper.next(); // Only proceed if there are fees
            } else {
              Notiflix.Notify.failure(res.status_desc || "Failed to fetch fee list");
            }
          } catch (e) {
            console.error("Decryption / Parsing error:", e);
            Notiflix.Notify.failure("Failed to decrypt fee data");
          }
        },

        error: (err: any) => {
          console.error("API Fetch Error:", err);
          Notiflix.Notify.failure("Unable to fetch fee list");
        }
      });
    } catch (error) {
      console.error("Encryption error:", error);
      Notiflix.Notify.failure("Failed to encrypt request");
    }
  }

  trackByMerchantId(index: number, item: any) {
    return item.merchantId;
  }

  toggleFeeSelection(row: any) {
    if (row.isMapped) {
      return;
    }

    if (this.isFeeSelected(row)) {
      this.selectedFees = this.selectedFees.filter(f => f.fee_code !== row.fee_code);
    } else {
      this.selectedFees.push(row);
    }

    const codes = this.selectedFees.map(f => f.fee_code);
    this.step2Form.get('fees')?.setValue(codes);
  }

  isFeeSelected(row: any): boolean {
    return this.selectedFees.some(f => f.fee_code === row.fee_code);
  }

  submitMapping() {
    const payload = {
      admin_name: this.step1Form.value.admin_name,
      merchant_name: this.step1Form.value.merchant_name,
      mcc: this.step1Form.value.mcc,
      fee_codes: this.step2Form.value.fees,
      mid: this.step1Form.value.mid,
      "status": "ACTIVE"
    };

    try {
      const encryptionKey = this.cryptoService.encryptionKey;

      // Encrypt request body
      const encryptedPayload = this.cryptoService.encryptRequest(JSON.stringify(payload), encryptionKey);

      this.service.mapFee({ RequestData: encryptedPayload }).subscribe({

        next: (encryptedRes: any) => {
          try {
            if (!encryptedRes?.ResponseData) {
              Notiflix.Notify.failure("Invalid encrypted response");
              return;
            }

            // Decrypt response
            const decryptedJSON = this.cryptoService.decryptResponse(
              encryptedRes.ResponseData,
              encryptionKey
            );

            const res = JSON.parse(decryptedJSON);

            if (res.status === "SUCCESS") {
              Notiflix.Notify.success(res.statusDesc || "Fee Mapped Successfully!");
              setTimeout(() => {
                window.location.reload();
              }, 1000);
            } else {
              Notiflix.Notify.failure(res.statusDesc || "Fee mapping failed");
            }

          } catch (error) {
            console.error("Decryption error:", error);
            Notiflix.Notify.failure("Failed to decrypt server response");
          }
        },

        error: (err: any) => {
          console.error("API Error:", err);
          Notiflix.Notify.failure("Error submitting mapping");
        }
      });

    } catch (error) {
      console.error("Encryption error:", error);
      Notiflix.Notify.failure("Failed to encrypt mapping data");
    }
  }

}

