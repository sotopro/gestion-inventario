import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { User } from '../../interfaces/users.interface';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent {
  private userService = inject(UserService);

  // toSignal() convierte el Observable en Signal automaticamente
  // initialValue evita que sea undefined al inicio

  users = toSignal(this.userService.getUsers(), { initialValue: [] as User[] });

  totalUsers = computed(() => this.users().length);
  userWithWebs = computed(
    () => this.users().filter((user) => user.website).length,
  );
}
