import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';

import { ITodo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  TodoArr: ITodo[] = [];

  constructor(
    private todoservice: TodoService,
    private snackbar: SnackbarService,
    private matDialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.todoservice.fetchtodos()
      .subscribe({
        next: (data: ITodo[]) => {
          this.TodoArr = data;
        },
        error: (err: any) => {
          console.log(err);
        }
      });
  }

  onremovetodo(todoid: string): void {

    const config = new MatDialogConfig();

    config.width = '300px';
    config.disableClose = true;
    config.data = `Are You Sure ? You Want To Remove Todo Id ${todoid}`;

    const matRef = this.matDialog.open(
      GetConfirmationComponent,
      config
    );

    matRef.afterClosed()
      .subscribe((result: boolean) => {

        if (result) {

          this.todoservice.onRemove(todoid)
            .subscribe({
              next: (res: any) => {

                this.TodoArr = this.TodoArr.filter(
                  todo => todo.todoid !== todoid
                );

                this.snackbar.opensnackbar(res.msg);
              },

              error: (err: any) => {
                this.snackbar.opensnackbar(
                  err?.error?.msg || 'Failed to remove todo'
                );
              }
            });

        }

      });
  }

  onEdit(todo: ITodo): void {
    this.todoservice.edittodosub$.next(todo);
  }

  trackByfunc(index: number, todo: ITodo): string {
    return todo.todoid;
  }

}