import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { MatDialog } from '@angular/material/dialog';
import { InsertProgramComponent } from '../Dialogs/insert-program/insert-program.component';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';
@Component({
  selector: 'app-program-creation',
  templateUrl: './program-creation.component.html',
  styleUrls: ['./program-creation.component.scss']
})
export class ProgramCreationComponent implements OnInit {

  @ViewChild('searchInput') searchInput!: ElementRef;

  searchTerm: any;

  originalData!: any[];
  displayedColumns: string[] = [
    'program_id',
        'program_cat',
    'program_name',
    'program_code',
  ];
  dataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  pageSize = 5;
  isCollapsed: any = false;


  constructor(
    private fb: FormBuilder,
    private service: ApiService,
    private dialog: MatDialog,
    private cryptoService: CryptoEncodeService
  ) { }

  ngOnInit(): void {

    this.service.isCollapsed$.subscribe((isCollapsed: any) => {
      this.isCollapsed = isCollapsed;
    });
    this.fetchPrograms();

  }


  fetchPrograms() {
    this.service.fetchAllProgram().subscribe({
      next: (encryptedData: any) => {
        try {
          if (!encryptedData?.ResponseData) {
            Notiflix.Notify.failure("Invalid encrypted response");
            return;
          }
          const encryptionKey = this.cryptoService.encryptionKey;
          const decryptedResponse = this.cryptoService.decryptResponse(
            encryptedData.ResponseData,
            encryptionKey
          );
          const data = JSON.parse(decryptedResponse);
          if (data.status === "SUCCESS" && data.unmapped_txn) {
            this.originalData = data.unmapped_txn;
            this.dataSource = new MatTableDataSource(data.unmapped_txn);
            this.dataSource.paginator = this.paginator;
          } else {
            Notiflix.Notify.failure(data.status_desc || "Failed to fetch programs");
          }

        } catch (error) {
          console.error("Decryption / Parsing error:", error);
          Notiflix.Notify.failure("Error decrypting program data");
        }
      },

      error: (err: any) => {
        console.error("API Error:", err);
        Notiflix.Notify.failure("Failed to fetch programs");
      }
    });
  }

  insertProgram() {
    this.dialog.open(InsertProgramComponent, {
      height: '69%',
      width: '40%',
      enterAnimationDuration: '300ms',
      exitAnimationDuration: '300ms',
      disableClose: true,
      restoreFocus: false,
      autoFocus: false,
    });
  }



}
