class membershipPlan {
    static totalPlanTypes = 0;
    constructor(name, monthlyFee, maxSlots) {
        this.name = name;
        this.monthlyFee = monthlyFee;
        this.maxSlots = maxSlots;
        this.availableSlots = maxSlots;
        membershipPlan.totalPlanTypes++;
    }

    getPlanInfo(){
        console.log(
            `Plan: ${this.name} | Monthly Fee: $${this.monthlyFee}/month | Slots: ${this.availableSlots}/${this.maxSlots} available`
        );
    }

    static getTotalPlanTypes() {
        return membershipPlan.totalPlanTypes;
    }
}


class gymMember {
    constructor(name, email) {
        this.name = name;
        this.email = email;
        this.activePlan = null;
    }

    displayMemberInfo() {
        console.log(`${this.name} | Email: ${this.email} | Plan: ${this.activePlan ? this.activePlan.name : 'None'}`);
    }

    subscribe(plan) {
        if (plan.availableSlots > 0) {
            if (this.activePlan) {
                this.activePlan.availableSlots++;
                console.log(`${this.name} switched from ${this.activePlan.name} to ${plan.name}`);
                
            } else {
                console.log(`${this.name} successfully subscribed to the ${plan.name} plan at $${plan.monthlyFee}/month.`);
                
            }
            plan.availableSlots--;
            this.activePlan = plan
        } else {
            console.log(`Sorry, the ${plan.name} plan is full. ${this.name} could not subscribe.`);
            
        }
    }

    upgradePlan(plan) {
        if (this.activePlan && plan.monthlyFee <= this.activePlan.monthlyFee) {
            console.log(`${this.name} Cannot upgrade : ${plan.name} ($${plan.monthlyFee}/month) is not higher than current plan ${this.activePlan.name} ($${this.activePlan.monthlyFee}/month).`);
            return;
        }
        this.subscribe(plan);
    }

    downgradePlan(plan) {
        if (!this.activePlan) {
            console.log(`${this.name} has no active plan to downgrade from.`);
            return;
        }
        if (plan.monthlyFee >= this.activePlan.monthlyFee) {
            console.log(`${this.name} Cannot downgrade: ${plan.name} ($${plan.monthlyFee}/month) is not lower than current plan ${this.activePlan.name} ($${this.activePlan.monthlyFee}/month).`);
            return;
        }
        this.subscribe(plan);
    }

    cancelSubscription(){
        if (this.activePlan) {
            console.log(`${this.name} has cancelled their ${this.activePlan.name} membership.`);
            this.activePlan.availableSlots++;
            this.activePlan = null;
        } else {
            console.log(`${this.name} has no active membership to cancel.`);
            
        }
    }
}


// Membership Plans
const basicPlan = new membershipPlan('Basic', 29, 8);
const premiumPlan = new membershipPlan('Premium', 59, 4);
const vipPlan = new membershipPlan('VIP', 99, 2);


console.log('============= Subscription Plans =============');
basicPlan.getPlanInfo();
console.log('------------------------------------------');
premiumPlan.getPlanInfo();
console.log('------------------------------------------');
vipPlan.getPlanInfo();
console.log('===========================================');
console.log(`Total plan types: ${membershipPlan.getTotalPlanTypes()}`);


// Subscribers Object Creation
const subscriber1 = new gymMember('Henry', 'henry.@gym.com');
const subscriber2 = new gymMember('Angel', 'angel.@gym.com');
const subscriber3 = new gymMember('Martin', 'martin.@gym.com');
const subscriber4 = new gymMember('Nancy', 'nancy.@gym.com');

console.log('\n============ Subscribers ============');
subscriber1.displayMemberInfo();
subscriber2.displayMemberInfo();
subscriber3.displayMemberInfo();
subscriber4.displayMemberInfo();


// Subscribers subscribing to plans
console.log('\n============ Subscription ============');
subscriber1.subscribe(basicPlan);
subscriber2.subscribe(vipPlan);
subscriber3.subscribe(premiumPlan);
subscriber4.subscribe(basicPlan);


// Upgrading Plans & Cancelling Plans
console.log('\n============ Upgrades, Downgrades & Cancellations ============');
subscriber1.upgradePlan(premiumPlan);     //valid ugrade
subscriber3.upgradePlan(vipPlan);       //invalid - not an upgrade
subscriber2.downgradePlan(basicPlan);     //valid downgrade
subscriber1.downgradePlan(vipPlan);       //invalid - not a downgrade
subscriber4.cancelSubscription();         //valid cancellation
subscriber4.cancelSubscription();         //invalid - no active plan to cancel


// Updated Plan Information
console.log('\n============ UPDATED PLAN INFO ============');
basicPlan.getPlanInfo();
console.log('------------------------------------------');
premiumPlan.getPlanInfo();
console.log('------------------------------------------');
vipPlan.getPlanInfo();


// Final Subscriber Status
console.log('\n============ Final Subscriber Status ============');
subscriber1.displayMemberInfo();
subscriber2.displayMemberInfo();
subscriber3.displayMemberInfo();
subscriber4.displayMemberInfo();