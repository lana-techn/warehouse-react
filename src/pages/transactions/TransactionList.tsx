import Sidebar from "../../components/Sidebar";
import { Link } from "react-router-dom";
import { useFetchLatestMerchantTransactions } from "../../hooks/useTransactions"; 
import { useAuth } from "../../hooks/useAuth"; 
import UserProfileCard from "../../components/UserProfileCard";
import React, { useState, useEffect } from "react";
import { useFetchProduct } from "../../hooks/useProducts";
import { Merchant } from "../../types/merchant";

const TransactionList = () => {
  const { user } = useAuth();
  const [merchant, setMerchant] = useState<Merchant | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  // Ambil data merchant dari localStorage
  useEffect(() => {
    const cachedMerchant = localStorage.getItem('merchantData');
    if (cachedMerchant) {
      try {
        const merchantData = JSON.parse(cachedMerchant);
        setMerchant(merchantData);
      } catch (error) {
        console.error('Error parsing merchant data:', error);
      }
    }
  }, []);

  // Fetch transactions dengan pagination
  const { 
    data: transactionsResponse, 
    isLoading: loadingTransactions 
  } = useFetchLatestMerchantTransactions(merchant?.id || 0, limit, currentPage);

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

  // Pagination handlers
  const handlePrevPage = () => {
    if (transactionsResponse?.data?.pagination?.has_prev) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (transactionsResponse?.data?.pagination?.has_next) {
      setCurrentPage(prev => prev + 1);
    }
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
                <h1 className="font-bold text-2xl">Manage Transactions</h1>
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
            <section
              id="Warehouse-Info"
              className="flex items-center justify-between rounded-3xl p-[18px] gap-3 bg-white"
            >
              <div className="flex size-16 rounded-2xl bg-monday-background items-center justify-center overflow-hidden">
                <img
                  src={merchant?.photo}
                  className="size-full object-contain"
                  alt="icon"
                />
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <p className="font-semibold text-xl">{merchant?.name}</p>
                <p className="flex items-center gap-1 font-medium text-lg text-monday-gray">
                  <img
                    src="assets/images/icons/call-grey.svg"
                    className="size-6 flex shrink-0"
                    alt="icon"
                  />
                  <span>{merchant?.phone}</span>
                </p>
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <p className="flex items-center gap-1 font-medium text-monday-gray">
                  <img
                    src="assets/images/icons/user-grey.svg"
                    className="size-4 flex shrink-0"
                    alt="icon"
                  />
                  <span>Keeper Name:</span>
                </p>
                <p className="font-semibold text-lg">
                  {user?.name} (You)
                </p>
              </div>
            </section>
            <section
              id="Products"
              className="flex flex-col gap-6 flex-1 rounded-3xl p-[18px] px-0 bg-white"
            >
              <div
                id="Header"
                className="flex items-center justify-between px-[18px]"
              >
                <div className="flex flex-col gap-[6px]">
                  <p className="flex items-center gap-[6px]">
                    <img
                      src="assets/images/icons/receipt-text-black.svg"
                      className="size-6 flex shrink-0"
                      alt="icon"
                    />
                    <span className="font-semibold text-2xl">
                      {transactionsResponse?.data?.pagination?.total_records || 0} Total Transactions
                    </span>
                  </p>
                  <p className="font-semibold text-lg text-monday-gray">
                    View and update your transactions list here.
                  </p>
                </div>
                <Link
                  to={"/transactions/add"}
                  className="btn btn-primary font-semibold"
                >
                  Add New
                  <img
                    src="assets/images/icons/add-square-white.svg"
                    className="flex sixe-6 shrink-0"
                    alt="icon"
                  />
                </Link>
              </div>
              <hr className="border-monday-border" />
              <div
                id="Product-List"
                className="flex flex-col px-4 gap-5 flex-1"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-xl">All Transactions</p>
                </div>
                {loadingTransactions ? (
                  <p className="text-gray-500">Loading transactions...</p>
                ) : transactionsResponse?.data?.transactions && transactionsResponse.data.transactions.length > 0 ? (
                  <>
                    {transactionsResponse.data.transactions.map((tx) => (
                    <div className="card-merchant flex flex-col rounded-2xl border border-monday-border">
                      <div className="flex flex-col gap-5 p-4 pb-5">
                        <p className="font-semibold text-lg">
                          Customer Details
                        </p>
                        <div className="flex items-center justify-between gap-3">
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
                            <p className="flex items-center gap-1 font-medium text-lg text-monday-gray">
                              <img
                                src="assets/images/icons/sms-grey.svg"
                                className="size-6 flex shrink-0"
                                alt="icon"
                              />
                              <span>{tx.email}</span>
                            </p>
                          </div>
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
                                  <div className="flex items-center gap-3 w-[420px] shrink-0">
                                    <div className="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden">
                                      <img
                                        src={tp.product_photo}
                                        className="size-full object-contain"
                                        alt="icon"
                                      />
                                    </div>
                                    <div className="flex flex-col gap-2 flex-1">
                                      <p className="font-semibold text-xl">
                                        {tp.product_name}
                                      </p>
                                      <p className="font-semibold text-xl text-monday-blue">
                                        Rp {tp.price.toLocaleString("id")}
                                        <span className="text-monday-gray">
                                          ({tp.quantity}x)
                                        </span>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-[6px] w-full justify-center">
                                    <img
                                      src={tp.category.photo}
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
                        <div className="flex items-center gap-4">
                          <p className="font-semibold text-xl text-monday-blue">
                            Rp {tx.grand_total.toLocaleString("id")}
                          </p>
                          <Link
                            to={`/transactions/details/${tx.id}`}
                            className="btn btn-primary-opacity font-semibold min-w-[120px]"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                    ))}
                    
                    {/* Pagination Controls */}
                    {transactionsResponse?.data?.pagination && (
                      <div className="flex items-center justify-center gap-4 mt-6">
                        <button
                          onClick={handlePrevPage}
                          disabled={!transactionsResponse.data.pagination.has_prev}
                          className="btn btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Previous
                        </button>
                        <span className="font-semibold">
                          Page {transactionsResponse.data.pagination.current_page} of {transactionsResponse.data.pagination.total_pages}
                        </span>
                        <button
                          onClick={handleNextPage}
                          disabled={!transactionsResponse.data.pagination.has_next}
                          className="btn btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Next
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div
                    id="Empty-State"
                    className="hidden flex flex-col flex-1 items-center justify-center rounded-[20px] border-dashed border-2 border-monday-gray gap-6"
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
              </div>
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

export default TransactionList;
