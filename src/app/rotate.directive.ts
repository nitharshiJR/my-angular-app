import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appRotate]',
  standalone: true,
})
export class RotateDirective implements OnInit {
  @Input() appRotate = '180deg';

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.el.nativeElement.style.transform = `rotate(${this.appRotate})`;
    this.el.nativeElement.style.display = 'inline-block';
  }
}
