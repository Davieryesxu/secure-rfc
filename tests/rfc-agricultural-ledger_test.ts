import { Clarinet, Tx, Chain, Account, types } from 'https://deno.land/x/clarinet@v1.5.4/index.ts';
import { assertEquals } from 'https://deno.land/std@0.170.0/testing/asserts.ts';

Clarinet.test({
    name: "Test producer registration",
    async fn(chain: Chain, accounts: Map<string, Account>) {
        const deployer = accounts.get('deployer')!;
        const producer = accounts.get('wallet_1')!;

        let block = chain.mineBlock([
            Tx.contractCall(
                'rfc-agricultural-ledger', 
                'register-producer', 
                [
                    types.ascii('Organic Valley Farms'),
                    types.ascii('California Central Valley')
                ], 
                producer.address
            )
        ]);

        // Assert registration is successful
        assertEquals(block.receipts[0].result, '(ok true)');
    }
});

Clarinet.test({
    name: "Test plot registration",
    async fn(chain: Chain, accounts: Map<string, Account>) {
        const deployer = accounts.get('deployer')!;
        const producer = accounts.get('wallet_1')!;

        let block = chain.mineBlock([
            Tx.contractCall(
                'rfc-agricultural-ledger', 
                'register-producer', 
                [
                    types.ascii('Organic Valley Farms'),
                    types.ascii('California Central Valley')
                ], 
                producer.address
            ),
            Tx.contractCall(
                'rfc-agricultural-ledger', 
                'register-plot', 
                [
                    types.ascii('North Field'),
                    types.uint(100),
                    types.ascii('Loamy Sand')
                ], 
                producer.address
            )
        ]);

        // Assert plot registration is successful
        assertEquals(block.receipts[1].result, '(ok u1)');
    }
});