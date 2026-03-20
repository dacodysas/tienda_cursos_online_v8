import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../modules/auth/service/auth.service';
import { CartService } from '../../modules/tienda-guest/service/cart.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

declare function cartSidenav():any;

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  user:any = null; 
  listCarts: any = [];
  totalSum: any = 0;
  
  constructor(
    public authService: AuthService,  
    public cartService: CartService, 
    public toaster: ToastrService,
    private router: Router,
  ){}

  ngOnInit(): void {
    this.user = this.authService.user;

    this.cartService.currentData$.subscribe((resp:any) => {
      this.listCarts = resp;
      this.totalSum = this.listCarts.reduce((sum:number, item:any) => sum + item.total,0);
    });

    if(this.user){
      this.cartService.listCart().subscribe((resp:any) => {
        resp.carts.data.forEach((cart:any) => {
          this.cartService.addCart(cart);
        });
      });
    }

    setTimeout(() => {
      cartSidenav();
    }, 50);
  }

  logout(){
    this.authService.logout();
  }

  removeItem(cart:any){
    this.cartService.deleteCart(cart.id).subscribe((resp) => {
      this.toaster.success('EL CURSO SE HA REMOVIDO CORRECTAMENTE');
      this.cartService.removeItemCart(cart);
    });
  }

  // --- SOLUCIÓN AQUÍ ---
  irAlCarrito() {
    // 1. Forzamos la eliminación de la sombra/backdrop
    const backdrop = document.querySelector('.cart-sidenav-menu-active'); // Revisa si tu template usa esta clase o '.modal-backdrop'
    const sideMenu = document.querySelector('.cart-sidenav-menu'); // O la clase del contenedor de tu carrito
    
    // Quitamos las clases de "activo" que pone el JS externo
    if (sideMenu) sideMenu.classList.remove('active');
    
    // Limpieza general de sombras de Bootstrap/Template
    document.querySelectorAll('.modal-backdrop, .cart-overlay').forEach(el => el.remove());
    document.body.classList.remove('cart-sidenav-menu-active', 'modal-open');
    document.body.style.overflow = '';

    // 2. Navegamos al carrito
    this.router.navigate(['/carrito']);
  }
}
