import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { GeneralLedgerPage } from './general-ledger.page';

describe('GeneralLedgerPage', () => {
	let component: GeneralLedgerPage;
	let fixture: ComponentFixture<GeneralLedgerPage>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [GeneralLedgerPage],
			imports: [IonicModule.forRoot()],
		}).compileComponents();

		fixture = TestBed.createComponent(GeneralLedgerPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
