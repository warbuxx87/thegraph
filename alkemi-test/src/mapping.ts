import {
  SupplyReceived as SupplyReceivedEvent,
  SupplyOrgFeeAsAdmin as SupplyOrgFeeAsAdminEvent,
  SupplyWithdrawn as SupplyWithdrawnEvent,
  BorrowTaken as BorrowTakenEvent,
  BorrowRepaid as BorrowRepaidEvent,
  BorrowLiquidated as BorrowLiquidatedEvent,
  NewAdmin as NewAdminEvent,
  SupportedMarket as SupportedMarketEvent,
  NewRiskParameters as NewRiskParametersEvent,
  NewOriginationFee as NewOriginationFeeEvent,
  SetMarketInterestRateModel as SetMarketInterestRateModelEvent,
  EquityWithdrawn as EquityWithdrawnEvent,
  Failure as FailureEvent
} from "../generated/AlkemiEarnOpenRinkeby/AlkemiEarnOpenRinkeby"
import {
  SupplyReceived,
  SupplyOrgFeeAsAdmin,
  SupplyWithdrawn,
  BorrowTaken,
  BorrowRepaid,
  BorrowLiquidated,
  NewAdmin,
  SupportedMarket,
  NewRiskParameters,
  NewOriginationFee,
  SetMarketInterestRateModel,
  EquityWithdrawn,
  Failure
} from "../generated/schema"

import { AlkemiEarnOpenRinkeby } from '../generated/AlkemiEarnOpenRinkeby/AlkemiEarnOpenRinkeby'

import {   
  TypedMap,
  BigInt,
  BigDecimal,
  Address
} from "@graphprotocol/graph-ts";

class MarketToken {
  name: string;
  decimals: number;
}

export let symbols =  new TypedMap<string, MarketToken>();

let weth: MarketToken =  {name: "WETH", decimals: 18}
let usdc: MarketToken =  {name: "USDC", decimals: 6}
let wbtc: MarketToken =  {name: "WBTC", decimals: 8}
let dai: MarketToken =  {name: "DAI", decimals: 18}


symbols.set("0xf7c05cfc2e060dc2e8abfcc334eab420d6455fe6", weth);
symbols.set("0x4dbcdf9b62e891a7cec5a2568c3f4faf9e8abe2b", usdc);
symbols.set("0x577d296678535e4903d59a4c929b718e1d575e0a", wbtc);
symbols.set("0x5592ec0cfb4dbc12d3ab100b257153436a1f0fea", dai);


export function handleSupplyReceived(event: SupplyReceivedEvent): void {
  let entity = new SupplyReceived(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.account = event.params.account
  entity.asset = event.params.asset
  entity.amount = event.params.amount
  entity.startingBalance = event.params.startingBalance
  entity.newBalance = event.params.newBalance
  entity.blockTimestamp = event.block.timestamp

  let assetString = event.params.asset.toHexString().toLowerCase()
  let priceETH = AlkemiEarnOpenRinkeby.bind(event.address).assetPrices(event.params.asset)
  entity.price = priceETH

  // This has the same outcome as above. The price is at the current block
  // let contractAddress = Address.fromString('E6A282CB974e8F86bf67198d65e9C1Da2D23b40d')
  // let currentPrice = AlkemiEarnOpenRinkeby.bind(contractAddress).assetPrices(event.params.asset)

  let getSymbol = symbols.get(assetString)
  if (!getSymbol) {
    entity.symbol = "Not mapped"
    entity.amountDecimal = BigDecimal.zero()
    entity.priceETHDecimal = BigDecimal.zero()
    entity.amountETH = BigDecimal.zero()
  }
  else {
    entity.symbol = getSymbol.name
    entity.amountDecimal = event.params.amount.divDecimal(BigDecimal.fromString(Math.pow(10, getSymbol.decimals).toString()))
    entity.priceETHDecimal = priceETH.divDecimal(BigDecimal.fromString(Math.pow(10, 18 + 18 - getSymbol.decimals).toString()))
    entity.amountETH = entity.amountDecimal.times(entity.priceETHDecimal)
  }
  entity.save()
}

export function handleSupplyOrgFeeAsAdmin(
  event: SupplyOrgFeeAsAdminEvent
): void {
  let entity = new SupplyOrgFeeAsAdmin(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.account = event.params.account
  entity.asset = event.params.asset
  entity.amount = event.params.amount
  entity.startingBalance = event.params.startingBalance
  entity.newBalance = event.params.newBalance
  entity.save()
}

export function handleSupplyWithdrawn(event: SupplyWithdrawnEvent): void {
  let entity = new SupplyWithdrawn(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.account = event.params.account
  entity.asset = event.params.asset
  entity.amount = event.params.amount
  entity.startingBalance = event.params.startingBalance
  entity.newBalance = event.params.newBalance
  entity.blockTimestamp = event.block.timestamp

  let assetString = event.params.asset.toHexString().toLowerCase()
  let priceETH = AlkemiEarnOpenRinkeby.bind(event.address).assetPrices(event.params.asset)
  entity.price = priceETH

  // This has the same outcome as above. The price is at the current block
  // let contractAddress = Address.fromString('E6A282CB974e8F86bf67198d65e9C1Da2D23b40d')
  // let currentPrice = AlkemiEarnOpenRinkeby.bind(contractAddress).assetPrices(event.params.asset)

  let getSymbol = symbols.get(assetString)
  if (!getSymbol) {
    entity.symbol = "Not mapped"
    entity.amountDecimal = BigDecimal.zero()
    entity.priceETHDecimal = BigDecimal.zero()
    entity.amountETH = BigDecimal.zero()
  }
  else {
    entity.symbol = getSymbol.name
    entity.amountDecimal = event.params.amount.divDecimal(BigDecimal.fromString(Math.pow(10, getSymbol.decimals).toString()))
    entity.priceETHDecimal = priceETH.divDecimal(BigDecimal.fromString(Math.pow(10, 18 + 18 - getSymbol.decimals).toString()))
    entity.amountETH = entity.amountDecimal.times(entity.priceETHDecimal)
  }

  entity.save()
}

export function handleBorrowTaken(event: BorrowTakenEvent): void {
  let entity = new BorrowTaken(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.account = event.params.account
  entity.asset = event.params.asset
  entity.amount = event.params.amount
  entity.startingBalance = event.params.startingBalance
  entity.borrowAmountWithFee = event.params.borrowAmountWithFee
  entity.newBalance = event.params.newBalance
  entity.blockTimestamp = event.block.timestamp

  let assetString = event.params.asset.toHexString().toLowerCase()
  let priceETH = AlkemiEarnOpenRinkeby.bind(event.address).assetPrices(event.params.asset)
  entity.price = priceETH

  // This has the same outcome as above. The price is at the current block
  // let contractAddress = Address.fromString('E6A282CB974e8F86bf67198d65e9C1Da2D23b40d')
  // let currentPrice = AlkemiEarnOpenRinkeby.bind(contractAddress).assetPrices(event.params.asset)

  let getSymbol = symbols.get(assetString)
  if (!getSymbol) {
    entity.symbol = "Not mapped"
    entity.amountDecimal = BigDecimal.zero()
    entity.priceETHDecimal = BigDecimal.zero()
    entity.amountETH = BigDecimal.zero()
  }
  else {
    entity.symbol = getSymbol.name
    entity.amountDecimal = event.params.amount.divDecimal(BigDecimal.fromString(Math.pow(10, getSymbol.decimals).toString()))
    entity.priceETHDecimal = priceETH.divDecimal(BigDecimal.fromString(Math.pow(10, 18 + 18 - getSymbol.decimals).toString()))
    entity.amountETH = entity.amountDecimal.times(entity.priceETHDecimal)
  }
  entity.save()
}

export function handleBorrowRepaid(event: BorrowRepaidEvent): void {
  let entity = new BorrowRepaid(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.account = event.params.account
  entity.asset = event.params.asset
  entity.amount = event.params.amount
  entity.startingBalance = event.params.startingBalance
  entity.newBalance = event.params.newBalance
  entity.blockTimestamp = event.block.timestamp

  let assetString = event.params.asset.toHexString().toLowerCase()
  let priceETH = AlkemiEarnOpenRinkeby.bind(event.address).assetPrices(event.params.asset)
  entity.price = priceETH

  // This has the same outcome as above. The price is at the current block
  // let contractAddress = Address.fromString('E6A282CB974e8F86bf67198d65e9C1Da2D23b40d')
  // let currentPrice = AlkemiEarnOpenRinkeby.bind(contractAddress).assetPrices(event.params.asset)

  let getSymbol = symbols.get(assetString)
  if (!getSymbol) {
    entity.symbol = "Not mapped"
    entity.amountDecimal = BigDecimal.zero()
    entity.priceETHDecimal = BigDecimal.zero()
    entity.amountETH = BigDecimal.zero()
  }
  else {
    entity.symbol = getSymbol.name
    entity.amountDecimal = event.params.amount.divDecimal(BigDecimal.fromString(Math.pow(10, getSymbol.decimals).toString()))
    entity.priceETHDecimal = priceETH.divDecimal(BigDecimal.fromString(Math.pow(10, 18 + 18 - getSymbol.decimals).toString()))
    entity.amountETH = entity.amountDecimal.times(entity.priceETHDecimal)
  }
  entity.save()
}

export function handleBorrowLiquidated(event: BorrowLiquidatedEvent): void {
  let entity = new BorrowLiquidated(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.targetAccount = event.params.targetAccount
  entity.assetBorrow = event.params.assetBorrow
  entity.borrowBalanceAccumulated = event.params.borrowBalanceAccumulated
  entity.amountRepaid = event.params.amountRepaid
  entity.liquidator = event.params.liquidator
  entity.assetCollateral = event.params.assetCollateral
  entity.amountSeized = event.params.amountSeized
  entity.save()
}

export function handleNewAdmin(event: NewAdminEvent): void {
  let entity = new NewAdmin(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.oldAdmin = event.params.oldAdmin
  entity.newAdmin = event.params.newAdmin
  entity.save()
}

export function handleSupportedMarket(event: SupportedMarketEvent): void {
  let entity = new SupportedMarket(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.asset = event.params.asset
  entity.interestRateModel = event.params.interestRateModel
  entity.save()
}

export function handleNewRiskParameters(event: NewRiskParametersEvent): void {
  let entity = new NewRiskParameters(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.oldCollateralRatioMantissa = event.params.oldCollateralRatioMantissa
  entity.newCollateralRatioMantissa = event.params.newCollateralRatioMantissa
  entity.oldLiquidationDiscountMantissa =
    event.params.oldLiquidationDiscountMantissa
  entity.newLiquidationDiscountMantissa =
    event.params.newLiquidationDiscountMantissa
  entity.save()
}

export function handleNewOriginationFee(event: NewOriginationFeeEvent): void {
  let entity = new NewOriginationFee(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.oldOriginationFeeMantissa = event.params.oldOriginationFeeMantissa
  entity.newOriginationFeeMantissa = event.params.newOriginationFeeMantissa
  entity.save()
}

export function handleSetMarketInterestRateModel(
  event: SetMarketInterestRateModelEvent
): void {
  let entity = new SetMarketInterestRateModel(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.asset = event.params.asset
  entity.interestRateModel = event.params.interestRateModel
  entity.save()
}

export function handleEquityWithdrawn(event: EquityWithdrawnEvent): void {
  let entity = new EquityWithdrawn(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.asset = event.params.asset
  entity.equityAvailableBefore = event.params.equityAvailableBefore
  entity.amount = event.params.amount
  entity.owner = event.params.owner
  entity.save()
}

export function handleFailure(event: FailureEvent): void {
  let entity = new Failure(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  entity.error = event.params.error
  entity.info = event.params.info
  entity.detail = event.params.detail
  entity.save()
}
