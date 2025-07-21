import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../services/language.service';
import { LucideAngularModule, Globe, Mail, Lock } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-multip',
  standalone: true,
  templateUrl: './multip.component.html',
  styleUrls: ['./multip.component.css'],
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [LucideAngularModule, RouterModule, CommonModule, NgSelectModule, FormsModule, TranslatePipe ]
})
export class MultipComponent implements OnInit {
  readonly Mail = Mail
  readonly Lock = Lock
  

  showGroupNameInfo = false;
  showNumberInfo = false;
  showNameInfo = false;
  showFamilyInfo = false;
  showCountryInfo = false;
  showLanguageInfo = false;
  showEmailInfo = false;
  showReEmailInfo = false;
  showAuthorizationInfo = false;
  showTownInfo = false;
  showDocumentInfo = false;
  showNumberDocumentInfo = false;
  showAddressInfo = false;
  showAdditionalNumberInfo = false;
  showAdditionalParticipationInfo = false;
  showLanguageTwoInfo = false;
  showAddressTwoInfo = false;
  showDocumentTwoInfo = false;
  showNumberTwoInfo = false;
  showTownTwoInfo = false;
  showFamilyTwoInfo = false;
  showNameTwoInfo = false;
  showEmailTwoInfo = false;
  showReEmailTwoInfo = false;
  showCountryTwoInfo = false;
  showNumberDocumentTwoInfo = false;

    currentLanguage = 'it';
  isRtl = false;
  activeStep = 1;

  dateOfBirth: string = '';

  stepDescriptions: string[] = [];

translateStepDescriptions() {
  this.stepDescriptions = this.stepDescriptionKeys.map(key =>
    this.translateService.instant(key)
  );
}

getStepTitleKey(): string {
  switch (this.activeStep) {
    case 1:
      return 'TITLE-FIRST';
    case 2:
      return 'TITLE-SECOND';
    case 3:
      return 'TITLE-THIRD';
    case 4:
      return 'TITLE-FOURTH';
    default:
      return '';
  }
}

  stepDescriptionKeys = [
  'STEP_DESCRIPTION_1',
  'STEP_DESCRIPTION_2',
  'STEP_DESCRIPTION_3',
  'STEP_DESCRIPTION_4'
];

  constructor(private languageService: LanguageService,
  private translateService: TranslateService) {}

  ngOnInit(): void {
    this.currentLanguage = this.languageService.getCurrentLanguage();
    this.isRtl = this.languageService.isRtl(this.currentLanguage);

    this.translateStepDescriptions();

    this.languageService.getLanguageStream().subscribe(lang => {
      this.currentLanguage = lang;
      this.isRtl = this.languageService.isRtl(lang);
      this.translateStepDescriptions();
    });
  }
  
  scrollToTop(): void {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  }


  setStep(step: number): void {
    if (step >= 1 && step <= 4) {
      this.activeStep = step;
    }
  }

  goBack(): void {
    if (this.activeStep === 1) {

      window.location.href = '/home';
    } else {
      this.setStep(this.activeStep - 1);
      this.scrollToTop();
    }
  }

  goForward(): void {
    if (this.activeStep < 4) {
      this.setStep(this.activeStep + 1);
      this.scrollToTop();
    }

  }


  countries = [
    { id: 1, name: "Afghanistan" },
    { id: 2, name: "Albania" },
    { id: 3, name: "Algeria" },
    { id: 4, name: "Andorra" },
    { id: 5, name: "Angola" },
    { id: 6, name: "Antigua & Deps" },
    { id: 7, name: "Argentina" },
    { id: 8, name: "Armenia" },
    { id: 9, name: "Australia" },
    { id: 10, name: "Austria" },
    { id: 11, name: "Azerbaijan" },
    { id: 12, name: "Bahamas" },
    { id: 13, name: "Bahrain" },
    { id: 14, name: "Bangladesh" },
    { id: 15, name: "Barbados" },
    { id: 16, name: "Belarus" },
    { id: 17, name: "Belgium" },
    { id: 18, name: "Belize" },
    { id: 19, name: "Benin" },
    { id: 20, name: "Bhutan" },
    { id: 21, name: "Bolivia" },
    { id: 22, name: "Bosnia Herzegovina" },
    { id: 23, name: "Botswana" },
    { id: 24, name: "Brazil" },
    { id: 25, name: "Brunei" },
    { id: 26, name: "Bulgaria" },
    { id: 27, name: "Burkina" },
    { id: 28, name: "Burundi" },
    { id: 29, name: "Cambodia" },
    { id: 30, name: "Cameroon" },
    { id: 31, name: "Canada" },
    { id: 32, name: "Cape Verde" },
    { id: 33, name: "Central African Rep" },
    { id: 34, name: "Chad" },
    { id: 35, name: "Chile" },
    { id: 36, name: "China" },
    { id: 37, name: "Colombia" },
    { id: 38, name: "Comoros" },
    { id: 39, name: "Congo" },
    { id: 40, name: "Congo {Democratic Rep}" },
    { id: 41, name: "Costa Rica" },
    { id: 42, name: "Croatia" },
    { id: 43, name: "Cuba" },
    { id: 44, name: "Cyprus" },
    { id: 45, name: "Czech Republic" },
    { id: 46, name: "Denmark" },
    { id: 47, name: "Djibouti" },
    { id: 48, name: "Dominica" },
    { id: 49, name: "Dominican Republic" },
    { id: 50, name: "East Timor" },
    { id: 51, name: "Ecuador" },
    { id: 52, name: "Egypt" },
    { id: 53, name: "El Salvador" },
    { id: 54, name: "Equatorial Guinea" },
    { id: 55, name: "Eritrea" },
    { id: 56, name: "Estonia" },
    { id: 57, name: "Ethiopia" },
    { id: 58, name: "Fiji" },
    { id: 59, name: "Finland" },
    { id: 60, name: "France" },
    { id: 61, name: "Gabon" },
    { id: 62, name: "Gambia" },
    { id: 63, name: "Georgia" },
    { id: 64, name: "Germany" },
    { id: 65, name: "Ghana" },
    { id: 66, name: "Greece" },
    { id: 67, name: "Grenada" },
    { id: 68, name: "Guatemala" },
    { id: 69, name: "Guinea" },
    { id: 70, name: "Guinea-Bissau" },
    { id: 71, name: "Guyana" },
    { id: 72, name: "Haiti" },
    { id: 73, name: "Honduras" },
    { id: 74, name: "Hungary" },
    { id: 75, name: "Iceland" },
    { id: 76, name: "India" },
    { id: 77, name: "Indonesia" },
    { id: 78, name: "Iran" },
    { id: 79, name: "Iraq" },
    { id: 80, name: "Ireland {Republic}" },
    { id: 81, name: "Israel" },
    { id: 82, name: "Italy" },
    { id: 83, name: "Ivory Coast" },
    { id: 84, name: "Jamaica" },
    { id: 85, name: "Japan" },
    { id: 86, name: "Jordan" },
    { id: 87, name: "Kazakhstan" },
    { id: 88, name: "Kenya" },
    { id: 89, name: "Kiribati" },
    { id: 90, name: "Korea North" },
    { id: 91, name: "Korea South" },
    { id: 92, name: "Kosovo" },
    { id: 93, name: "Kuwait" },
    { id: 94, name: "Kyrgyzstan" },
    { id: 95, name: "Laos" },
    { id: 96, name: "Latvia" },
    { id: 97, name: "Lebanon" },
    { id: 98, name: "Lesotho" },
    { id: 99, name: "Liberia" },
    { id: 100, name: "Libya" },
    { id: 101, name: "Liechtenstein" },
    { id: 102, name: "Lithuania" },
    { id: 103, name: "Luxembourg" },
    { id: 104, name: "Macedonia" },
    { id: 105, name: "Madagascar" },
    { id: 106, name: "Malawi" },
    { id: 107, name: "Malaysia" },
    { id: 108, name: "Maldives" },
    { id: 109, name: "Mali" },
    { id: 110, name: "Malta" },
    { id: 111, name: "Marshall Islands" },
    { id: 112, name: "Mauritania" },
    { id: 113, name: "Mauritius" },
    { id: 114, name: "Mexico" },
    { id: 115, name: "Micronesia" },
    { id: 116, name: "Moldova" },
    { id: 117, name: "Monaco" },
    { id: 118, name: "Mongolia" },
    { id: 119, name: "Montenegro" },
    { id: 120, name: "Morocco" },
    { id: 121, name: "Mozambique" },
    { id: 122, name: "Myanmar, {Burma}" },
    { id: 123, name: "Namibia" },
    { id: 124, name: "Nauru" },
    { id: 125, name: "Nepal" },
    { id: 126, name: "Netherlands" },
    { id: 127, name: "New Zealand" },
    { id: 128, name: "Nicaragua" },
    { id: 129, name: "Niger" },
    { id: 130, name: "Nigeria" },
    { id: 131, name: "Norway" },
    { id: 132, name: "Oman" },
    { id: 133, name: "Pakistan" },
    { id: 134, name: "Palau" },
    { id: 135, name: "Panama" },
    { id: 136, name: "Papua New Guinea" },
    { id: 137, name: "Paraguay" },
    { id: 138, name: "Peru" },
    { id: 139, name: "Philippines" },
    { id: 140, name: "Poland" },
    { id: 141, name: "Portugal" },
    { id: 142, name: "Qatar" },
    { id: 143, name: "Romania" },
    { id: 144, name: "Russian Federation" },
    { id: 145, name: "Rwanda" },
    { id: 146, name: "St Kitts & Nevis" },
    { id: 147, name: "St Lucia" },
    { id: 148, name: "Saint Vincent & the Grenadines" },
    { id: 149, name: "Samoa" },
    { id: 150, name: "San Marino" },
    { id: 151, name: "Sao Tome & Principe" },
    { id: 152, name: "Saudi Arabia" },
    { id: 153, name: "Senegal" },
    { id: 154, name: "Serbia" },
    { id: 155, name: "Seychelles" },
    { id: 156, name: "Sierra Leone" },
    { id: 157, name: "Singapore" },
    { id: 158, name: "Slovakia" },
    { id: 159, name: "Slovenia" },
    { id: 160, name: "Solomon Islands" },
    { id: 161, name: "Somalia" },
    { id: 162, name: "South Africa" },
    { id: 163, name: "South Sudan" },
    { id: 164, name: "Spain" },
    { id: 165, name: "Sri Lanka" },
    { id: 166, name: "Sudan" },
    { id: 167, name: "Suriname" },
    { id: 168, name: "Swaziland" },
    { id: 169, name: "Sweden" },
    { id: 170, name: "Switzerland" },
    { id: 171, name: "Syria" },
    { id: 172, name: "Taiwan" },
    { id: 173, name: "Tajikistan" },
    { id: 174, name: "Tanzania" },
    { id: 175, name: "Thailand" },
    { id: 176, name: "Togo" },
    { id: 177, name: "Tonga" },
    { id: 178, name: "Trinidad & Tobago" },
    { id: 179, name: "Tunisia" },
    { id: 180, name: "Turkey" },
    { id: 181, name: "Turkmenistan" },
    { id: 182, name: "Tuvalu" },
    { id: 183, name: "Uganda" },
    { id: 184, name: "Ukraine" },
    { id: 185, name: "United Arab Emirates" },
    { id: 186, name: "United Kingdom" },
    { id: 187, name: "United States" },
    { id: 188, name: "Uruguay" },
    { id: 189, name: "Uzbekistan" },
    { id: 190, name: "Vanuatu" },
    { id: 191, name: "Vatican City" },
    { id: 192, name: "Venezuela" },
    { id: 193, name: "Vietnam" },
    { id: 194, name: "Yemen" },
    { id: 195, name: "Zambia" },
    { id: 196, name: "Zimbabwe" }
  ];

  typeDocument = [
    { value: 'None', label: 'No option selected' },
    { value: 'ID', label: 'Identity card' },
    { value: 'Passport', label: 'Passport' },
  ]

  phonePrefix = [
    { value: '+1', label: 'United States (+1)'},
  { value: '+7', label: 'Russia (+7)' },
  { value: '+20', label: 'Egypt (+20)' },
  { value: '+30', label: 'Greece (+30)' },
  { value: '+31', label: 'Netherlands (+31)' },
  { value: '+32', label: 'Belgium (+32)' },
  { value: '+33', label: 'France (+33)' },
  { value: '+34', label: 'Spain (+34)' },
  { value: '+36', label: 'Hungary (+36)' },
  { value: '+39', label: 'Italy (+39)' },
  { value: '+40', label: 'Romania (+40)' },
  { value: '+41', label: 'Switzerland (+41)' },
  { value: '+43', label: 'Austria (+43)' },
  { value: '+44', label: 'United Kingdom (+44)' },
  { value: '+45', label: 'Denmark (+45)' },
  { value: '+46', label: 'Sweden (+46)' },
  { value: '+47', label: 'Norway (+47)' },
  { value: '+48', label: 'Poland (+48)' },
  { value: '+49', label: 'Germany (+49)' },
  { value: '+51', label: 'Peru (+51)' },
  { value: '+52', label: 'Mexico (+52)' },
  { value: '+53', label: 'Cuba (+53)' },
  { value: '+54', label: 'Argentina (+54)' },
  { value: '+55', label: 'Brazil (+55)' },
  { value: '+56', label: 'Chile (+56)' },
  { value: '+57', label: 'Colombia (+57)' },
  { value: '+58', label: 'Venezuela (+58)' },
  { value: '+60', label: 'Malaysia (+60)' },
  { value: '+61', label: 'Australia (+61)' },
  { value: '+62', label: 'Indonesia (+62)' },
  { value: '+63', label: 'Philippines (+63)' },
  { value: '+64', label: 'New Zealand (+64)' },
  { value: '+65', label: 'Singapore (+65)' },
  { value: '+66', label: 'Thailand (+66)' },
  { value: '+81', label: 'Japan (+81)' },
  { value: '+82', label: 'South Korea (+82)' },
  { value: '+84', label: 'Vietnam (+84)' },
  { value: '+86', label: 'China (+86)' },
  { value: '+90', label: 'Turkey (+90)' },
  { value: '+91', label: 'India (+91)' },
  { value: '+92', label: 'Pakistan (+92)' },
  { value: '+93', label: 'Afghanistan (+93)' },
  { value: '+94', label: 'Sri Lanka (+94)' },
  { value: '+95', label: 'Myanmar (+95)' },
  { value: '+98', label: 'Iran (+98)' },
  { value: '+211', label: 'South Sudan (+211)' },
  { value: '+212', label: 'Morocco (+212)' },
  { value: '+213', label: 'Algeria (+213)' },
  { value: '+216', label: 'Tunisia (+216)' },
  { value: '+218', label: 'Libya (+218)' },
  { value: '+220', label: 'Gambia (+220)' },
  { value: '+221', label: 'Senegal (+221)' },
  { value: '+222', label: 'Mauritania (+222)' },
  { value: '+223', label: 'Mali (+223)' },
  { value: '+224', label: 'Guinea (+224)' },
  { value: '+225', label: 'Ivory Coast (+225)' },
  { value: '+226', label: 'Burkina Faso (+226)' },
  { value: '+227', label: 'Niger (+227)' },
  { value: '+228', label: 'Togo (+228)' },
  { value: '+229', label: 'Benin (+229)' },
  { value: '+230', label: 'Mauritius (+230)' },
  { value: '+231', label: 'Liberia (+231)' },
  { value: '+232', label: 'Sierra Leone (+232)' },
  { value: '+233', label: 'Ghana (+233)' },
  { value: '+234', label: 'Nigeria (+234)' },
  { value: '+235', label: 'Chad (+235)' },
  { value: '+236', label: 'Central African Republic (+236)' },
  { value: '+237', label: 'Cameroon (+237)' },
  { value: '+238', label: 'Cape Verde (+238)' },
  { value: '+239', label: 'São Tomé and Príncipe (+239)' },
  { value: '+240', label: 'Equatorial Guinea (+240)' },
  { value: '+241', label: 'Gabon (+241)' },
  { value: '+242', label: 'Republic of the Congo (+242)' },
  { value: '+243', label: 'Democratic Republic of the Congo (+243)' },
  { value: '+244', label: 'Angola (+244)' },
  { value: '+245', label: 'Guinea-Bissau (+245)' },
  { value: '+246', label: 'British Indian Ocean Territory (+246)' },
  { value: '+247', label: 'Ascension Island (+247)' },
  { value: '+248', label: 'Seychelles (+248)' },
  { value: '+249', label: 'Sudan (+249)' },
  { value: '+250', label: 'Rwanda (+250)' },
  { value: '+251', label: 'Ethiopia (+251)' },
  { value: '+252', label: 'Somalia (+252)' },
  { value: '+253', label: 'Djibouti (+253)' },
  { value: '+254', label: 'Kenya (+254)' },
  { value: '+255', label: 'Tanzania (+255)' },
  { value: '+256', label: 'Uganda (+256)' },
  { value: '+257', label: 'Burundi (+257)' },
  { value: '+258', label: 'Mozambique (+258)' },
  { value: '+260', label: 'Zambia (+260)' },
  { value: '+261', label: 'Madagascar (+261)' },
  { value: '+262', label: 'Réunion (+262)' },
  { value: '+263', label: 'Zimbabwe (+263)' },
  { value: '+264', label: 'Namibia (+264)' },
  { value: '+265', label: 'Malawi (+265)' },
  { value: '+266', label: 'Lesotho (+266)' },
  { value: '+267', label: 'Botswana (+267)' },
  { value: '+268', label: 'Eswatini (+268)' },
  { value: '+269', label: 'Comoros (+269)' },
  { value: '+290', label: 'Saint Helena (+290)' },
  { value: '+291', label: 'Eritrea (+291)' },
  { value: '+297', label: 'Aruba (+297)' },
  { value: '+298', label: 'Faroe Islands (+298)' },
  { value: '+299', label: 'Greenland (+299)' },
  { value: '+350', label: 'Gibraltar (+350)' },
  { value: '+351', label: 'Portugal (+351)' },
  { value: '+352', label: 'Luxembourg (+352)' },
  { value: '+353', label: 'Ireland (+353)' },
  { value: '+354', label: 'Iceland (+354)' },
  { value: '+355', label: 'Albania (+355)' },
  { value: '+356', label: 'Malta (+356)' },
  { value: '+357', label: 'Cyprus (+357)' },
  { value: '+358', label: 'Finland (+358)' },
  { value: '+359', label: 'Bulgaria (+359)' },
  { value: '+370', label: 'Lithuania (+370)' },
  { value: '+371', label: 'Latvia (+371)' },
  { value: '+372', label: 'Estonia (+372)' },
  { value: '+373', label: 'Moldova (+373)' },
  { value: '+374', label: 'Armenia (+374)' },
  { value: '+375', label: 'Belarus (+375)' },
  { value: '+376', label: 'Andorra (+376)' },
  { value: '+377', label: 'Monaco (+377)' },
  { value: '+378', label: 'San Marino (+378)' },
  { value: '+379', label: 'Vatican City (+379)' },
  { value: '+380', label: 'Ukraine (+380)' },
  { value: '+381', label: 'Serbia (+381)' },
  { value: '+382', label: 'Montenegro (+382)' },
  { value: '+383', label: 'Kosovo (+383)' },
  { value: '+385', label: 'Croatia (+385)' },
  { value: '+386', label: 'Slovenia (+386)' },
  { value: '+387', label: 'Bosnia and Herzegovina (+387)' },
  { value: '+389', label: 'North Macedonia (+389)' },
  { value: '+420', label: 'Czech Republic (+420)' },
  { value: '+421', label: 'Slovakia (+421)' },
  { value: '+423', label: 'Liechtenstein (+423)' },
  { value: '+500', label: 'Falkland Islands (+500)' },
  { value: '+501', label: 'Belize (+501)' },
  { value: '+502', label: 'Guatemala (+502)' },
  { value: '+503', label: 'El Salvador (+503)' },
  { value: '+504', label: 'Honduras (+504)' },
  { value: '+505', label: 'Nicaragua (+505)' },
  { value: '+506', label: 'Costa Rica (+506)' },
  { value: '+507', label: 'Panama (+507)' },
  { value: '+508', label: 'Saint Pierre and Miquelon (+508)' },
  { value: '+509', label: 'Haiti (+509)' },
  { value: '+51', label: 'Peru (+51)' },
  { value: '+52', label: 'Mexico (+52)' },
  { value: '+53', label: 'Cuba (+53)' },
  { value: '+54', label: 'Argentina (+54)' },
  { value: '+55', label: 'Brazil (+55)' },
  { value: '+56', label: 'Chile (+56)' },
  { value: '+57', label: 'Colombia (+57)' },
  { value: '+58', label: 'Venezuela (+58)' },
  { value: '+590', label: 'Guadeloupe (+590)' },
  { value: '+591', label: 'Bolivia (+591)' },
  { value: '+592', label: 'Guyana (+592)' },
  { value: '+593', label: 'Ecuador (+593)' },
  { value: '+594', label: 'French Guiana (+594)' },
  { value: '+595', label: 'Paraguay (+595)' },
  { value: '+596', label: 'Martinique (+596)' },
  { value: '+597', label: 'Suriname (+597)' },
  { value: '+598', label: 'Uruguay (+598)' },
  { value: '+599', label: 'Curaçao (+599)' },
  { value: '+60', label: 'Malaysia (+60)' },
  { value: '+61', label: 'Australia (+61)' },
  { value: '+62', label: 'Indonesia (+62)' },
  { value: '+63', label: 'Philippines (+63)' },
  { value: '+64', label: 'New Zealand (+64)' },
  { value: '+65', label: 'Singapore (+65)' },
  { value: '+66', label: 'Thailand (+66)' },
  { value: '+670', label: 'East Timor (+670)' },
  { value: '+672', label: 'Australian External Territories (+672)' },
  { value: '+673', label: 'Brunei (+673)' },
  { value: '+674', label: 'Nauru (+674)' },
  { value: '+675', label: 'Papua New Guinea (+675)' },
  { value: '+676', label: 'Tonga (+676)' },
  { value: '+677', label: 'Solomon Islands (+677)' },
  { value: '+678', label: 'Vanuatu (+678)' },
  { value: '+679', label: 'Fiji (+679)' },
  { value: '+680', label: 'Palau (+680)' },
  { value: '+681', label: 'Wallis and Futuna (+681)' },
  { value: '+682', label: 'Cook Islands (+682)' },
  { value: '+683', label: 'Niue (+683)' },
  { value: '+685', label: 'Samoa (+685)' },
  { value: '+686', label: 'Kiribati (+686)' },
  { value: '+687', label: 'New Caledonia (+687)' },
  { value: '+688', label: 'Tuvalu (+688)' },
  { value: '+689', label: 'French Polynesia (+689)' },
  { value: '+690', label: 'Tokelau (+690)' },
  { value: '+691', label: 'Micronesia (+691)' },
  { value: '+692', label: 'Marshall Islands (+692)' },
  { value: '+850', label: 'North Korea (+850)' },
  { value: '+852', label: 'Hong Kong (+852)' },
  { value: '+853', label: 'Macau (+853)' },
  { value: '+855', label: 'Cambodia (+855)' },
  { value: '+856', label: 'Laos (+856)' },
  { value: '+880', label: 'Bangladesh (+880)' },
  { value: '+886', label: 'Taiwan (+886)' },
  { value: '+960', label: 'Maldives (+960)' },
  { value: '+961', label: 'Lebanon (+961)' },
  { value: '+962', label: 'Jordan (+962)' },
  { value: '+963', label: 'Syria (+963)' },
  { value: '+964', label: 'Iraq (+964)' },
  { value: '+965', label: 'Kuwait (+965)' },
  { value: '+966', label: 'Saudi Arabia (+966)' },
  { value: '+967', label: 'Yemen (+967)' },
  { value: '+968', label: 'Oman (+968)' },
  { value: '+970', label: 'Palestine (+970)' },
  { value: '+971', label: 'United Arab Emirates (+971)' },
  { value: '+972', label: 'Israel (+972)' },
  { value: '+973', label: 'Bahrain (+973)' },
  { value: '+974', label: 'Qatar (+974)' },
  { value: '+975', label: 'Bhutan (+975)' },
  { value: '+976', label: 'Mongolia (+976)' },
  { value: '+977', label: 'Nepal (+977)' },
  { value: '+992', label: 'Tajikistan (+992)' },
  { value: '+993', label: 'Turkmenistan (+993)' },
  { value: '+994', label: 'Azerbaijan (+994)' },
  { value: '+995', label: 'Georgia (+995)' },
  { value: '+996', label: 'Kyrgyzstan (+996)' },
  { value: '+998', label: 'Uzbekistan (+998)' },
  { value: '+1242', label: 'Bahamas (+1-242)' },
  { value: '+1246', label: 'Barbados (+1-246)' },
  { value: '+1264', label: 'Anguilla (+1-264)' },
  { value: '+1268', label: 'Antigua and Barbuda (+1-268)' },
  { value: '+1284', label: 'British Virgin Islands (+1-284)' },
  { value: '+1340', label: 'U.S. Virgin Islands (+1-340)' },
  { value: '+1441', label: 'Bermuda (+1-441)' },
  { value: '+1473', label: 'Grenada (+1-473)' },
  { value: '+1649', label: 'Turks and Caicos Islands (+1-649)' },
  { value: '+1664', label: 'Montserrat (+1-664)' },
  { value: '+1670', label: 'Northern Mariana Islands (+1-670)' },
  { value: '+1671', label: 'Guam (+1-671)' },
  { value: '+1684', label: 'American Samoa (+1-684)' },
  { value: '+1758', label: 'Saint Lucia (+1-758)' },
  { value: '+1767', label: 'Dominica (+1-767)' },
  { value: '+1784', label: 'Saint Vincent and the Grenadines (+1-784)' },
  { value: '+1787', label: 'Puerto Rico (+1-787)' },
  { value: '+1809', label: 'Dominican Republic (+1-809)' },
  { value: '+1868', label: 'Trinidad and Tobago (+1-868)' },
  { value: '+1869', label: 'Saint Kitts and Nevis (+1-869)' },
  { value: '+1876', label: 'Jamaica (+1-876)' },
  ]

  selectedPrefix = '';

  languages = [
  { value: 'AF', label: 'Afrikaans' },
  { value: 'SQ', label: 'Albanian' },
  { value: 'AR', label: 'Arabic' },
  { value: 'HY', label: 'Armenian' },
  { value: 'EU', label: 'Basque' },
  { value: 'BN', label: 'Bengali' },
  { value: 'BG', label: 'Bulgarian' },
  { value: 'CA', label: 'Catalan' },
  { value: 'KM', label: 'Cambodian' },
  { value: 'ZH', label: 'Chinese (Mandarin)' },
  { value: 'HR', label: 'Croatian' },
  { value: 'CS', label: 'Czech' },
  { value: 'DA', label: 'Danish' },
  { value: 'NL', label: 'Dutch' },
  { value: 'EN', label: 'English' },
  { value: 'ET', label: 'Estonian' },
  { value: 'FJ', label: 'Fiji' },
  { value: 'FI', label: 'Finnish' },
  { value: 'FR', label: 'French' },
  { value: 'KA', label: 'Georgian' },
  { value: 'DE', label: 'German' },
  { value: 'EL', label: 'Greek' },
  { value: 'GU', label: 'Gujarati' },
  { value: 'HE', label: 'Hebrew' },
  { value: 'HI', label: 'Hindi' },
  { value: 'HU', label: 'Hungarian' },
  { value: 'IS', label: 'Icelandic' },
  { value: 'ID', label: 'Indonesian' },
  { value: 'GA', label: 'Irish' },
  { value: 'IT', label: 'Italian' },
  { value: 'JA', label: 'Japanese' },
  { value: 'JW', label: 'Javanese' },
  { value: 'KO', label: 'Korean' },
  { value: 'LA', label: 'Latin' },
  { value: 'LV', label: 'Latvian' },
  { value: 'LT', label: 'Lithuanian' },
  { value: 'MK', label: 'Macedonian' },
  { value: 'MS', label: 'Malay' },
  { value: 'ML', label: 'Malayalam' },
  { value: 'MT', label: 'Maltese' },
  { value: 'MI', label: 'Maori' },
  { value: 'MR', label: 'Marathi' },
  { value: 'MN', label: 'Mongolian' },
  { value: 'NE', label: 'Nepali' },
  { value: 'NO', label: 'Norwegian' },
  { value: 'FA', label: 'Persian' },
  { value: 'PL', label: 'Polish' },
  { value: 'PT', label: 'Portuguese' },
  { value: 'PA', label: 'Punjabi' },
  { value: 'QU', label: 'Quechua' },
  { value: 'RO', label: 'Romanian' },
  { value: 'RU', label: 'Russian' },
  { value: 'SM', label: 'Samoan' },
  { value: 'SR', label: 'Serbian' },
  { value: 'SK', label: 'Slovak' },
  { value: 'SL', label: 'Slovenian' },
  { value: 'ES', label: 'Spanish' },
  { value: 'SW', label: 'Swahili' },
  { value: 'SV', label: 'Swedish' },
  { value: 'TA', label: 'Tamil' },
  { value: 'TT', label: 'Tatar' },
  { value: 'TE', label: 'Telugu' },
  { value: 'TH', label: 'Thai' },
  { value: 'BO', label: 'Tibetan' },
  { value: 'TO', label: 'Tonga' },
  { value: 'TR', label: 'Turkish' },
  { value: 'UK', label: 'Ukrainian' },
  { value: 'UR', label: 'Urdu' },
  { value: 'UZ', label: 'Uzbek' },
  { value: 'VI', label: 'Vietnamese' },
  { value: 'CY', label: 'Welsh' },
  { value: 'XH', label: 'Xhosa' }
];

formOfAddress = [
  { value: 'None', label: 'No option selected'},
  { value: 'Mr', label: 'Mr' },
  { value: 'Ms', label: 'Ms' },
  { value: 'Rev', label: 'Rev.' },
  { value: 'Sister', label: 'Sister' },
  { value: 'Brother', label: 'Brother' }
]


}


