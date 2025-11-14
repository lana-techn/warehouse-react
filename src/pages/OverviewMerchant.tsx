import Sidebar from "../components/Sidebar";
import { useAuth } from "../hooks/useAuth";
import { useFetchLatestMerchantTransactions } from "../hooks/useTransactions";
import UserProfileCard from "../components/UserProfileCard";
import React, { useState, useEffect } from "react";
import { useFetchProduct } from "../hooks/useProducts";
import { useFetchMerchantByKeeperId } from "../hooks/useMerchants";
import { useKeeperDashboard } from "../hooks/useDashboard";
import { Merchant } from "../types/merchant";

const OverviewMerchant = () => {
  const { user } = useAuth();
  const [merchantData, setMerchantData] = useState<Merchant | null>(null);
  
  // Ambil keeper_id dari user data
  const keeperId = user?.id;
  
  // Fetch merchant data berdasarkan keeper_id
  const { data: merchantResponse, isLoading: loadingMerchant } = useFetchMerchantByKeeperId(keeperId || 0);
  
  // Set merchant data dari response atau localStorage
  useEffect(() => {
    if (merchantResponse?.data) {
      setMerchantData(merchantResponse.data);
    } else {
      // Coba ambil dari localStorage jika response belum ada
      const cachedMerchant = localStorage.getItem('merchantData');
      if (cachedMerchant) {
        setMerchantData(JSON.parse(cachedMerchant));
      }
    }
  }, [merchantResponse]);
  
  const hasMerchant = !!merchantData?.id;

  // Fetch dashboard data untuk keeper
  const { data: dashboardData, isLoading: loadingDashboard } = useKeeperDashboard(
    merchantData?.id || 0,
    keeperId || 0
  );

  // Fetch latest transactions untuk merchant
  const { data: latestTransactionsResponse, isLoading: loadingLatestTransactions } = useFetchLatestMerchantTransactions(
    merchantData?.id || 0,
    2 // limit 2
  );

  // Gunakan data dari dashboard API atau fallback ke perhitungan manual
  const totalRevenue = dashboardData?.data?.total_revenue ?? 0;

  const totalTransactions = dashboardData?.data?.total_transactions ?? 0;

  const totalProductsSold = dashboardData?.data?.products_sold ?? 0;

  // Gunakan latest transactions dari API atau fallback ke transactions lama
  const latestTransactions = latestTransactionsResponse?.data?.transactions ?? [];

  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null
  );
  const { data: selectedProduct } = useFetchProduct(selectedProductId || 0);

  const [openTransactionIds, setOpenTransactionIds] = useState<number[]>([]);

  const toggleAccordion = (id: number) => {
    setOpenTransactionIds((prev) =>
      prev.includes(id) ? prev.filter((openId) => openId !== id) : [...prev, id]
    );
  };

  return (
    <>
      <div id="main-container" className="flex flex-1">
        <Sidebar />
        <div id="Content" className="flex flex-col flex-1 p-6 pt-0">
          <div
            id="Top-Bar"
            className="flex items-center w-full gap-6 mt-[30px] mb-6"
          >
            <div className="flex items-center gap-6 h-[92px] bg-white w-full rounded-3xl p-[18px]">
              <div className="flex flex-col gap-[6px] w-full">
                <h1 className="font-bold text-2xl">Merchant Overview</h1>
              </div>
              <div className="flex items-center flex-nowrap gap-3">
                <a href="#">
                  <div className="flex size-14 rounded-full bg-monday-gray-background items-center justify-center overflow-hidden">
                    <img
                      src="assets/images/icons/search-normal-black.svg"
                      className="size-6"
                      alt="icon"
                    />
                  </div>
                </a>
                <a href="#">
                  <div className="flex size-14 rounded-full bg-monday-gray-background items-center justify-center overflow-hidden">
                    <img
                      src="assets/images/icons/notification-black.svg"
                      className="size-6"
                      alt="icon"
                    />
                  </div>
                </a>
                <div className="relative w-fit">
                  <div className="flex size-14 rounded-full bg-monday-lime-green items-center justify-center overflow-hidden">
                    <img
                      src="assets/images/icons/crown-black-fill.svg"
                      className="size-6"
                      alt="icon"
                    />
                  </div>
                  <p className="absolute transform -translate-x-1/2 left-1/2 -bottom-2 rounded-[20px] py-1 px-2 bg-monday-black text-white w-fit font-extrabold text-[8px]">
                    PRO
                  </p>
                </div>
              </div>
            </div>
            <UserProfileCard />
          </div>
          <main className="flex flex-col gap-6 flex-1">
            <section className="grid grid-cols-3 gap-6">
              <div
                id="Total-Revenue"
                className="flex flex-col rounded-3xl p-[18px] gap-5 bg-white"
              >
                <div className="flex size-14 rounded-full bg-monday-blue/10 items-center justify-center">
                  <img
                    src="assets/images/icons/wallet-blue-fill.svg"
                    className="size-6"
                    alt="icon"
                  />
                </div>
                <div className="flex flex-col gap-[6px]">
                  <p className="font-semibold text-[32px]">
                    Rp {totalRevenue.toLocaleString("id")}
                  </p>
                  <p className="font-medium text-lg text-monday-gray">
                    Total Revenue
                  </p>
                </div>
              </div>
              <div
                id="Total-Transactions"
                className="flex flex-col rounded-3xl p-[18px] gap-5 bg-white"
              >
                <div className="flex size-14 rounded-full bg-monday-blue/10 items-center justify-center">
                  <img
                    src="assets/images/icons/document-text-blue-fill.svg"
                    className="size-6"
                    alt="icon"
                  />
                </div>
                <div className="flex flex-col gap-[6px]">
                  <p className="font-semibold text-[32px]">
                    {totalTransactions}
                  </p>
                  <p className="font-medium text-lg text-monday-gray">
                    Total Transactions
                  </p>
                </div>
              </div>
              <div
                id="Products-Sold"
                className="flex flex-col rounded-3xl p-[18px] gap-5 bg-white"
              >
                <div className="flex size-14 rounded-full bg-monday-blue/10 items-center justify-center">
                  <img
                    src="assets/images/icons/bag-blue-fill.svg"
                    className="size-6"
                    alt="icon"
                  />
                </div>
                <div className="flex flex-col gap-[6px]">
                  <p className="font-semibold text-[32px]">
                    {totalProductsSold.toLocaleString()}
                  </p>
                  <p className="font-medium text-lg text-monday-gray">
                    Products Sold
                  </p>
                </div>
              </div>
            </section>
            <section
              id="Lastest-Transaction"
              className="flex flex-col gap-5 flex-1 rounded-3xl p-[18px] bg-white"
            >
              <h2 className="font-bold text-xl">Lastest Transaction</h2>

              {latestTransactions.length > 0 ? (
                latestTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="card-merchant flex flex-col rounded-2xl border border-monday-border"
                  >
                    <div className="flex items-center justify-between p-4 gap-3 pb-5">
                      <div className="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden">
                        <img
                          src="assets/images/icons/user-thin-grey.svg"
                          className="flex size-[42px] shrink-0"
                          alt="icon"
                        />
                      </div>
                      <div className="flex flex-col gap-2 flex-1">
                        <p className="font-semibold text-xl">{tx.name}</p>
                        <p className="flex items-center gap-1 font-medium text-lg text-monday-gray">
                          <img
                            src="assets/images/icons/call-grey.svg"
                            className="size-6 flex shrink-0"
                            alt="icon"
                          />
                          <span>{tx.phone}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-[6px]">
                        <img
                          src="assets/images/icons/shop-black.svg"
                          className="size-6 flex shrink-0"
                          alt="icon"
                        />
                        <p className="font-semibold text-lg text-nowrap">
                          {'merchant' in tx ? tx.merchant_name : tx.merchant_name}
                        </p>
                      </div>
                    </div>
                    <hr className="border-monday-border" />
                    <div className="flex flex-col px-4 gap-5 py-5">
                      <button
                        onClick={() => toggleAccordion(tx.id)}
                        className="flex items-center justify-between"
                      >
                        <p className="font-semibold text-lg">
                          Product Assigned ({tx.transaction_products.length})
                        </p>
                        <img
                          src="assets/images/icons/arrow-circle-up.svg"
                          className={`size-6 flex shrink-0 transition-300 ${
                            openTransactionIds.includes(tx.id)
                              ? "rotate-180"
                              : ""
                          }`}
                          alt="icon"
                        />
                      </button>

                      {openTransactionIds.includes(tx.id) && (
                        <div
                          id="1-Product-Assigned"
                          className="flex flex-col gap-5"
                        >
                          {tx.transaction_products.map((tp) => (
                            <React.Fragment key={tp.id}>
                              <div className="card flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3 w-full">
                                  <div className="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden">
                                    <img
                                      src={ tp.product_photo}
                                      className="size-full object-contain"
                                      alt="icon"
                                    />
                                  </div>
                                  <div className="flex flex-col gap-2 flex-1">
                                    <p className="font-semibold text-xl line-clamp-1">
                                      { tp.product_name}
                                    </p>
                                    <p className="font-semibold text-xl text-monday-blue">
                                      Rp {(tp.price).toLocaleString("id")}
                                      <span className="text-monday-gray">
                                        ({tp.quantity}x)
                                      </span>
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-[6px] w-full">
                                  <img
                                    src="assets/images/icons/Makeup-black.svg"
                                    className="size-6 flex shrink-0"
                                    alt="icon"
                                  />
                                  <p className="font-semibold text-lg text-nowrap">
                                    {tp.category.name}
                                  </p>
                                </div>
                                <button
                                  onClick={() => {
                                    setSelectedProductId(tp.product_id);
                                  }}
                                  className="btn btn-primary-opacity min-w-[130px] font-semibold"
                                >
                                  Details
                                </button>
                              </div>
                              <hr className="border-monday-border last:hidden" />
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </div>
                    <hr className="border-monday-border" />
                    <div className="flex items-center justify-between px-4 py-5">
                      <p className="flex items-center gap-1 font-semibold text-lg text-monday-gray">
                        <img
                          src="assets/images/icons/money-grey.svg"
                          className="size-6 flex shrink-0"
                          alt="icon"
                        />
                        Grandtotal:
                      </p>
                      <p className="font-semibold text-xl text-monday-blue">
                        Rp {tx.grand_total.toLocaleString("id")}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div
                  id="Empty-State"
                  className=" flex flex-col flex-1 items-center justify-center rounded-[20px] border-dashed border-2 border-monday-gray gap-6"
                >
                  <img
                    src="assets/images/icons/document-text-grey.svg"
                    className="size-[52px]"
                    alt="icon"
                  />
                  <p className="font-semibold text-monday-gray">
                    Oops, it looks like there's no data yet.
                  </p>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
      {selectedProductId && selectedProduct && (
        <div className="modal flex flex-1 items-center justify-center h-full fixed top-0 w-full">
          <div
            onClick={() => setSelectedProductId(null)}
            className="absolute w-full h-full bg-[#292D32B2] cursor-pointer"
          />
          <div className="relative flex flex-col w-[406px] shrink-0 rounded-3xl p-[18px] gap-5 bg-white">
            <div className="modal-header flex items-center justify-between">
              <p className="font-semibold text-xl">Product Details</p>
              <button
                onClick={() => setSelectedProductId(null)}
                className="flex size-14 rounded-full items-center justify-center bg-monday-gray-background"
              >
                <img
                  src="assets/images/icons/close-circle-black.svg"
                  className="size-6"
                  alt="icon"
                />
              </button>
            </div>
            <div className="modal-content flex flex-col rounded-3xl border border-monday-border p-4 gap-5">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                  <p className="flex items-center gap-[6px] font-semibold text-lg">
                    <img
                      src={selectedProduct.category.photo}
                      className="size-6 flex shrink-0"
                      alt="icon"
                    />
                    {selectedProduct.name}
                  </p>
                  <p className="font-bold text-lg">
                    {selectedProduct.category.name}
                  </p>
                  <p className="font-semibold text-[17px] text-monday-blue">
                    Rp {selectedProduct.price.toLocaleString("id")}
                  </p>
                </div>
                <div className="flex size-[100px] rounded-2xl bg-monday-gray-background items-center justify-center overflow-hidden">
                  <img
                    src={selectedProduct.thumbnail}
                    className="size-full object-contain"
                    alt="icon"
                  />
                </div>
              </div>
              <hr className="border-monday-border" />
              <div>
                <p className="font-medium text-sm text-monday-gray">
                  Product About
                </p>
                <p className="font-semibold leading-[160%]">
                  {selectedProduct.about}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OverviewMerchant;
