import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, expect, it, vi } from 'vitest';
import PayPage from '@/pages/PayPage';
const calls=vi.hoisted(()=>({settings:vi.fn(),resolve:vi.fn(),start:vi.fn(),selfServe:vi.fn(),redirect:vi.fn()}));
vi.mock('@/components/seo/Seo',()=>({default:()=>null}));
vi.mock('@/lib/payments/walkInPay',()=>({fetchWalkInPaySettings:calls.settings,resolveWalkInPayment:calls.resolve,startWalkInPayment:calls.start,startSelfServePayment:calls.selfServe,formatWalkInAmount:(amount:number)=>`BBD ${amount.toFixed(2)}`}));
vi.mock('@/lib/payments/scotiaConnect',()=>({redirectToScotiaPayment:calls.redirect}));
afterEach(()=>{cleanup();vi.clearAllMocks()});
it('renders the actual customer confirmation view with the draft amount and no payable action or network call',()=>{
  render(<MemoryRouter initialEntries={['/admin/docs/studio?token=should-never-resolve']}><PayPage previewPayment={{customerName:'Sample Optical',amount:226,currency:'052',reason:'Invoice 96769-TEST',hasEmail:true}}/></MemoryRouter>);
  expect(screen.getByRole('heading',{name:'Confirm your payment'})).toBeTruthy();expect(screen.getByText('Sample Optical')).toBeTruthy(); expect(screen.getByText('Invoice 96769-TEST')).toBeTruthy();
  const button=screen.getByRole<HTMLButtonElement>('button',{name:'Pay BBD 226.00'});expect(button.disabled).toBe(true);fireEvent.click(button);
  for(const fn of Object.values(calls))expect(fn).not.toHaveBeenCalled();
});
