import { Component, OnInit, Inject } from "@angular/core"
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog"


@Component({
  selector: 'app-get-confirmation',
  templateUrl: './get-confirmation.component.html',
  styleUrls: ['./get-confirmation.component.scss']
})
export class GetConfirmationComponent implements OnInit {
getdata !: string
  constructor(private matdialogref : MatDialogRef<GetConfirmationComponent>,
    @Inject(MAT_DIALOG_DATA) msg : string
  ) { this.getdata = msg}

  ngOnInit(): void {
  }
  onclose(flag : boolean){
    this.matdialogref.close(flag)


  }

}
