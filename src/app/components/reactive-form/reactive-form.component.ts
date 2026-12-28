import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
import { sign } from 'crypto';
import { isatty } from 'tty';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.scss']
})
export class ReactiveFormComponent implements OnInit {
  signUpform !: FormGroup;
  genderArr: string[] = ["male", "female", "other"];
  countriesArr: string[] = ["India", "Dubai", "Austrelia", "Japan", "China", "korea"];
  constructor() { }

  ngOnInit(): void {
    this.createSignUpForm();
    this.checkAddSame();
    this.patchSameAddress();
  }

  createSignUpForm() {
    this.signUpform = new FormGroup({
      username: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$")]),
      gender: new FormControl("male"),
      address: new FormGroup(
        {
          currentAddress: new FormGroup({
            streetName: new FormControl(null, [Validators.required]),
            country: new FormControl("India", [Validators.required]),
            city: new FormControl(null, [Validators.required]),
            pincode: new FormControl(null, [Validators.required])
          }),
          permanenantAddress: new FormGroup({
            streetName: new FormControl(null, [Validators.required]),
            country: new FormControl(null, [Validators.required]),
            city: new FormControl(null, [Validators.required]),
            pincode: new FormControl(null, [Validators.required])
          }),
          isAddressSame: new FormControl({ value: false, disabled: true })
        }
      ),

      skills: new FormArray([
        new FormControl(null, [Validators.required])
      ]),

      dependents: new FormArray([
        new FormGroup({
          name: new FormControl(null, [Validators.required]),
          relationship: new FormControl(null, [Validators.required]),
          citizenship: new FormControl(null, [Validators.required]),
          isTravellingWithYou: new FormControl(null, [Validators.required]),
        })
      ]),

      password: new FormControl(null, [Validators.required, Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])[^\s]{8,16}$")]),
      confirmPassword: new FormControl(null, [Validators.required])
    })
  }



  onSubmit() {
    if (this.signUpform.invalid) {
      this.signUpform.markAllAsTouched();
      console.log(this.signUpform);

    } else {
      alert(`Your data is submitted :)`);
    }
  }

  get control() {
    return this.signUpform.controls;
  }

  get perAdd() {
    return this.signUpform.get('address')?.get('permanenantAddress');

  }
  get currAdd() {
    return this.signUpform.get('address')?.get('currentAddress');
  }

  get isAddSame() {
    return this.signUpform.get('address')?.get("isAddressSame");
  }

  checkAddSame() {
    this.currAdd?.valueChanges.subscribe(val => {
      if (this.currAdd?.valid) {
        this.isAddSame?.enable();
      } else{
       this.isAddSame?.disable()
       this.isAddSame?.reset()

      }
    })
  }

  patchSameAddress() {
    this.isAddSame?.valueChanges.subscribe(val => {
      if (val) {
        this.perAdd?.patchValue(this.currAdd?.value);
        this.perAdd?.disable();
      } else {
        this.perAdd?.reset();
        this.perAdd?.enable();

      }
    })
  }

}
