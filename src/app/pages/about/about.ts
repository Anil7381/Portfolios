import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

interface Value { title: string; body: string; }

@Component({
  selector: 'app-about',
  imports: [RouterLink, RevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly values: Value[] = [
    { title: 'Made by hand', body: 'Every piece is finished by makers we know by name, in small batches that respect the material and the maker alike.' },
    { title: 'Honest materials', body: 'Solid oak, hand-blown glass, stonewashed linen. We choose materials that age into character rather than wear out.' },
    { title: 'Built to last', body: 'We design against trends. The goal is an object you keep for decades and pass on, not one you replace next season.' },
    { title: 'Lighter footprint', body: 'Plastic-free packaging, carbon-neutral shipping, and a take-back programme for pieces at the end of their life.' },
  ];

  readonly stats = [
    { value: '38', label: 'Independent makers' },
    { value: '12', label: 'Countries shipped to' },
    { value: '4.9★', label: 'Average rating' },
    { value: '0', label: 'Single-use plastic' },
  ];
}
