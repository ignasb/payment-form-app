import {render, screen} from '@testing-library/react';
import userEvent, {type UserEvent} from '@testing-library/user-event';
import PaymentForm from "./PaymentForm.tsx";
import {beforeEach, describe, expect, it} from "vitest";
import payerAccounts from "../const/payerAccounts.ts";
import formatIban from "../utils/formatIban.ts";
import formatCurrencyIntl from "../utils/formatCurrencyIntl.ts";
import {localesMap} from "../utils/localesMap.ts";

describe('PaymentForm Component', () => {
    describe('General Tests', () => {
        beforeEach(() => {
            render(<PaymentForm/>);
        });

        it('should render the payment form', () => {
            expect(screen.getByText('paymentForm.title')).toBeInTheDocument();
        });

        it('should render all required form fields', () => {
            expect(screen.getByLabelText('paymentForm.payerAccount')).toBeInTheDocument();
            expect(screen.getByLabelText('paymentForm.payeeName')).toBeInTheDocument();
            expect(screen.getByLabelText('paymentForm.payeeAccount')).toBeInTheDocument();
            expect(screen.getByLabelText('paymentForm.paymentPurpose')).toBeInTheDocument();
            expect(screen.getByLabelText('paymentForm.paymentAmount')).toBeInTheDocument();
        });

        it('should render the submit button', () => {
            const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});
            expect(submitButton).toBeInTheDocument();
        });
    })

    describe('Interaction Tests', () => {
        let user: UserEvent;
        beforeEach(async () => {
            user = userEvent.setup();

            render(<PaymentForm/>);
        });

        describe('General form validation', () => {
            it('should fill in form mocked data and confirm it is valid and formatted', async () => {
                const payerAccountField = screen.getByLabelText('paymentForm.payerAccount');
                await user.click(payerAccountField);
                await user.click(screen.getByText(formatIban(payerAccounts[0].iban)));

                const payeeNameField = screen.getByLabelText('paymentForm.payeeName');
                await user.type(payeeNameField, 'John Doe');

                expect(payeeNameField).toHaveValue('John Doe');
                expect(payeeNameField).toBeValid();

                const payeeAccountField = screen.getByLabelText('paymentForm.payeeAccount');
                await user.type(payeeAccountField, 'DE89370400440532013000');
                expect(payeeAccountField).toHaveValue(formatIban('DE89370400440532013000'));
                expect(payeeAccountField).toBeValid();

                const paymentPurposeField = screen.getByLabelText('paymentForm.paymentPurpose');
                await user.type(paymentPurposeField, 'Test payment purpose');
                expect(paymentPurposeField).toHaveValue('Test payment purpose');
                expect(paymentPurposeField).toBeValid();

                const paymentAmountField = screen.getByLabelText('paymentForm.paymentAmount');
                await user.type(paymentAmountField, '1234.50');

                const defaultLocale = localesMap.get('en');
                const formatted = formatCurrencyIntl(1234.50, defaultLocale);
                const expectedWithSpace = formatted.replace('€', '€ ');
                expect(paymentAmountField).toHaveValue(expectedWithSpace);
                expect(paymentAmountField).toBeValid();
            })
        })

        describe('Payee Name validation', () => {
            it('should show error when payee name is not provided', async () => {
                const payeeNameField = screen.getByLabelText('paymentForm.payeeName');

                // Leave payee name empty and try to submit
                const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});
                await user.click(submitButton);

                expect(payeeNameField).toBeInvalid();
            });

            it('should be valid when payee name is between 1 and 70 characters', async () => {
                const payeeNameField = screen.getByLabelText('paymentForm.payeeName');
                const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});

                // Test with 1 character
                await user.type(payeeNameField, 'J');
                await user.click(submitButton);
                expect(payeeNameField).toHaveValue('J');
                expect(payeeNameField).toBeValid();

                // Test with 35 characters
                await user.clear(payeeNameField);
                const midLengthName = 'a'.repeat(35);
                await user.type(payeeNameField, midLengthName);
                await user.click(submitButton);
                expect(payeeNameField).toHaveValue(midLengthName);
                expect(payeeNameField).toBeValid();

                // Test with 70 characters (maximum valid length)
                await user.clear(payeeNameField);
                const maxLengthName = 'a'.repeat(70);
                await user.type(payeeNameField, maxLengthName);
                await user.click(submitButton);
                expect(payeeNameField).toHaveValue(maxLengthName);
                expect(payeeNameField).toBeValid();
            });

            it('should show error when payee name is more than 70 characters', async () => {
                const payeeNameField = screen.getByLabelText('paymentForm.payeeName');
                const longName = 'a'.repeat(71);
                await user.type(payeeNameField, longName);

                const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});
                await user.click(submitButton);

                expect(payeeNameField).toBeInvalid();
            });

        })

        describe('Payee Account validation', () => {
            it('should show error when payee account matches payer account', async () => {
                const payerAccountField = screen.getByLabelText('paymentForm.payerAccount');
                await user.click(payerAccountField);
                await user.click(screen.getByText(formatIban(payerAccounts[0].iban)));

                const payeeAccountField = screen.getByLabelText('paymentForm.payeeAccount');
                await user.type(payeeAccountField, payerAccounts[0].iban);

                expect(payeeAccountField).toHaveValue(formatIban(payerAccounts[0].iban));

                // Fill other required fields to enable validation
                const payeeNameField = screen.getByLabelText('paymentForm.payeeName');
                await user.type(payeeNameField, 'John Doe');

                const paymentPurposeField = screen.getByLabelText('paymentForm.paymentPurpose');
                await user.type(paymentPurposeField, 'Test payment');

                const paymentAmountField = screen.getByLabelText('paymentForm.paymentAmount');
                await user.type(paymentAmountField, '10');

                // Try submitting to trigger validation
                const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});
                await user.click(submitButton);

                expect(payeeAccountField).toBeInvalid();
                expect(screen.getByText('paymentForm.errors.samePayerAndPayeeAccount')).toBeInTheDocument();
            });

            it('should validate one valid and one invalid IBAN', async () => {
                const payeeAccountField = screen.getByLabelText('paymentForm.payeeAccount');

                // Test valid IBAN
                const validIban = 'DE89370400440532013000';
                await user.type(payeeAccountField, validIban);
                expect(payeeAccountField).toHaveValue(formatIban(validIban));
                expect(payeeAccountField).toBeValid();

                // Clear field and test invalid IBAN
                await user.clear(payeeAccountField);
                const invalidIban = 'DE13999';
                await user.type(payeeAccountField, invalidIban);
                expect(payeeAccountField).toHaveValue(formatIban(invalidIban));

                // Try submitting to trigger validation
                const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});
                await user.click(submitButton);

                expect(payeeAccountField).toBeInvalid();
            });

            it('should test pasting 5 valid ibans', async () => {
                // Valid IBANs from different countries
                const validIbans = [
                    'DE89370400440532013000', // Germany
                    'GB29NWBK60161331926819', // United Kingdom
                    'FR1420041010050500013M02606', // France
                    'IT60X0542811101000000123456', // Italy
                    'ES9121000418450200051332', // Spain
                ];

                const payeeAccountField = screen.getByLabelText('paymentForm.payeeAccount');

                for (const iban of validIbans) {
                    await user.clear(payeeAccountField);
                    await user.click(payeeAccountField);
                    await user.paste(iban);

                    expect(payeeAccountField).toHaveValue(formatIban(iban));
                    expect(payeeAccountField).toBeValid();
                }
            })
        })

        describe('Payment purpose validation', () => {
            it('should show error when payment purpose is less than 3 symbols', async () => {
                const paymentPurposeField = screen.getByLabelText('paymentForm.paymentPurpose');
                await user.type(paymentPurposeField, 'ab');

                const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});
                await user.click(submitButton);

                expect(paymentPurposeField).toBeInvalid();
            });

            it('should be valid when payment purpose is 3 or more symbols', async () => {
                const paymentPurposeField = screen.getByLabelText('paymentForm.paymentPurpose');

                await user.type(paymentPurposeField, 'abc');
                expect(paymentPurposeField).toHaveValue('abc');
                expect(paymentPurposeField).toBeValid();

                await user.clear(paymentPurposeField);
                await user.type(paymentPurposeField, 'Test payment purpose');
                expect(paymentPurposeField).toHaveValue('Test payment purpose');
                expect(paymentPurposeField).toBeValid();
            });

            it('should show error when payment purpose is more than 135 symbols', async () => {
                const paymentPurposeField = screen.getByLabelText('paymentForm.paymentPurpose');
                const longText = 'a'.repeat(136);
                await user.type(paymentPurposeField, longText);

                const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});
                await user.click(submitButton);

                expect(paymentPurposeField).toBeInvalid();
            });

        })

        describe('Payment Amount validation', () => {
            it('should convert negative payment amount to positive value', async () => {
                const paymentAmountField = screen.getByLabelText('paymentForm.paymentAmount');
                await user.type(paymentAmountField, '-1234.50');

                const defaultLocale = localesMap.get('en');
                const formatted = formatCurrencyIntl(1234.50, defaultLocale);
                const expectedWithSpace = formatted.replace('€', '€ ');
                expect(paymentAmountField).toHaveValue(expectedWithSpace);
            });

            it('should show error when payment amount is equal to 0.00', async () => {
                const payerAccountField = screen.getByLabelText('paymentForm.payerAccount');
                await user.click(payerAccountField);
                await user.click(screen.getByText(formatIban(payerAccounts[0].iban)));

                const paymentAmountField = screen.getByLabelText('paymentForm.paymentAmount');
                await user.type(paymentAmountField, '0.00');

                const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});
                await user.click(submitButton);

                expect(paymentAmountField).toBeInvalid();
            });

            it('should expect valid field when payment amount is less than selected account balance', async () => {
                const payerAccountField = screen.getByLabelText('paymentForm.payerAccount');
                await user.click(payerAccountField);
                await user.click(screen.getByText(formatIban(payerAccounts[0].iban)));

                const paymentAmountField = screen.getByLabelText('paymentForm.paymentAmount');
                const validAmount = payerAccounts[0].balance - 100;
                await user.type(paymentAmountField, validAmount.toString());

                const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});
                await user.click(submitButton);

                expect(paymentAmountField).toBeValid();
            });

            it('should expect invalid field when payment amount exceeds selected account balance', async () => {
                const payerAccountField = screen.getByLabelText('paymentForm.payerAccount');
                await user.click(payerAccountField);
                await user.click(screen.getByText(formatIban(payerAccounts[0].iban)));

                const payeeNameField = screen.getByLabelText('paymentForm.payeeName');
                await user.type(payeeNameField, 'John Doe');

                const payeeAccountField = screen.getByLabelText('paymentForm.payeeAccount');
                await user.type(payeeAccountField, 'DE89370400440532013000');

                const paymentPurposeField = screen.getByLabelText('paymentForm.paymentPurpose');
                await user.type(paymentPurposeField, 'Test payment');

                const paymentAmountField = screen.getByLabelText('paymentForm.paymentAmount');
                const excessAmount = payerAccounts[0].balance + 100;
                await user.type(paymentAmountField, excessAmount.toString());

                const submitButton = screen.getByRole('button', {name: 'paymentForm.submitButton'});
                await user.click(submitButton);

                expect(paymentAmountField).toBeInvalid();
            });
        })
    })
});
