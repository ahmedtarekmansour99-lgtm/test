import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'converte'
})
export class ConvertePipe implements PipeTransform {

  transform(value: any, targetUnit: string): number | string {

    if (!value) {
      return "";
    }

    switch (targetUnit.toLowerCase()) {

      case 'km': return value * 1.60934;
      case 'm': return value * 1609.34;
      case 'cm': return  value*1609.34*100;
      default: return value;
    }

  }

}
