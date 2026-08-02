import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'passStatus',
})
export class PassStatusPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
