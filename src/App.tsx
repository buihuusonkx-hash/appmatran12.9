/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PenSquare, FileText, Download, Plus, Trash2, ChevronRight, Edit3, Save, X, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- CƠ SỞ DỮ LIỆU CHUẨN CT 2018 (SÁCH CÁNH DIỀU) ---
const curriculumData: Record<string, Record<string, { nhanBiet: string; thongHieu: string; vanDung: string }>> = {
  "Chương VI. Một số yếu tố của xác suất": {
    "Xác suất có điều kiện": {
      nhanBiet: "- Nhận biết được khái niệm xác suất có điều kiện.",
      thongHieu: "- Tính được xác suất có điều kiện trong những trường hợp đơn giản.\n- Nhận biết được hai biến cố độc lập.",
      vanDung: "- Giải quyết được một số bài toán thực tế có sử dụng xác suất có điều kiện."
    },
    "Xác suất toàn phần": {
      nhanBiet: "- Nhận biết được công thức xác suất toàn phần.\n- Nhận biết được công thức Bayes.",
      thongHieu: "- Vận dụng được công thức xác suất toàn phần và công thức Bayes để tính toán xác suất trong các bài toán đơn giản.",
      vanDung: "- Giải quyết được một số bài toán thực tiễn gắn với công thức xác suất toàn phần và công thức Bayes."
    }
  },
  "Chương 1. Nguyên hàm, tích phân": {
    "Nguyên hàm": {
      nhanBiet: "- Nhận biết được khái niệm nguyên hàm của một hàm số.\n- Nhận biết được bảng nguyên hàm cơ bản.",
      thongHieu: "- Tính được nguyên hàm trong những trường hợp đơn giản.",
      vanDung: "- Giải quyết bài toán thực tiễn gắn với nguyên hàm."
    },
    "Tích phân": {
      nhanBiet: "- Nhận biết được khái niệm và tính chất của tích phân.",
      thongHieu: "- Tính được tích phân bằng bảng nguyên hàm và tính chất.",
      vanDung: "- Sử dụng phương pháp đổi biến, từng phần.\n- Ứng dụng tích phân giải quyết bài toán thực tế."
    }
  }
};

const defaultLevels = () => [
  { tenMucDo: 'Nhận biết', shortName: 'NB', yeuCau: '', color: 'text-emerald-600', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-100', qs: { nlc: '', ds: '', tln: '' } },
  { tenMucDo: 'Thông hiểu', shortName: 'TH', yeuCau: '', color: 'text-amber-600', bgColor: 'bg-amber-50', borderColor: 'border-amber-100', qs: { nlc: '', ds: '', tln: '' } },
  { tenMucDo: 'Vận dụng', shortName: 'VD', yeuCau: '', color: 'text-rose-600', bgColor: 'bg-rose-50', borderColor: 'border-rose-100', qs: { nlc: '', ds: '', tln: '' } },
  { tenMucDo: 'Vận dụng cao', shortName: 'VDC', yeuCau: '', color: 'text-purple-600', bgColor: 'bg-purple-50', borderColor: 'border-purple-100', qs: { nlc: '', ds: '', tln: '' } }
];

const defaultStructure = {
  nlc: 12,
  ds: 4, // 4 câu, mỗi câu 4 ý
  tln: 6
};

export default function App() {
  const [activeTab, setActiveTab] = useState('nhap-lieu');
  const [data, setData] = useState<any[]>([]);
  const [editingContent, setEditingContent] = useState<{ cIdx: number, nIdx: number } | null>(null);
  const [editingChapter, setEditingChapter] = useState<number | null>(null);
  const [config, setConfig] = useState(defaultStructure);

  // Khởi tạo 1 chương trống khi load app
  useEffect(() => {
    setData([{ tenChuong: '', noiDungs: [{ tenNoiDung: '', soTiet: 5, mucDos: defaultLevels() }] }]);
  }, []);

  const themChuongMoi = () => {
    setData([...data, { tenChuong: '', noiDungs: [{ tenNoiDung: '', soTiet: 5, mucDos: defaultLevels() }] }]);
  };

  const xoaChuong = (cIdx: number) => {
    const newData = data.filter((_, index) => index !== cIdx);
    setData(newData.length ? newData : [{ tenChuong: '', noiDungs: [{ tenNoiDung: '', mucDos: defaultLevels() }] }]);
  };

  const themNoiDung = (chuongIndex: number) => {
    const newData = [...data];
    newData[chuongIndex].noiDungs.push({ tenNoiDung: '', soTiet: 5, mucDos: defaultLevels() });
    setData(newData);
  };

  const xoaNoiDung = (chuongIndex: number, ndIndex: number) => {
    const newData = [...data];
    newData[chuongIndex].noiDungs = newData[chuongIndex].noiDungs.filter((_: any, index: number) => index !== ndIndex);
    if (newData[chuongIndex].noiDungs.length === 0) {
      newData[chuongIndex].noiDungs = [{ tenNoiDung: '', soTiet: 5, mucDos: defaultLevels() }];
    }
    setData(newData);
  };

  // HÀM XỬ LÝ LÕI: Tự động map Yêu cầu cần đạt
  const handleChonNoiDung = (chuongIndex: number, ndIndex: number, tenNoiDungSelected: string) => {
    const newData = JSON.parse(JSON.stringify(data));
    const chuong = newData[chuongIndex];
    const noiDung = chuong.noiDungs[ndIndex];
    
    noiDung.tenNoiDung = tenNoiDungSelected;

    const chuongData = curriculumData[chuong.tenChuong];
    if (chuongData && chuongData[tenNoiDungSelected]) {
      const yc = chuongData[tenNoiDungSelected];
      noiDung.mucDos[0].yeuCau = yc.nhanBiet;
      noiDung.mucDos[1].yeuCau = yc.thongHieu;
      noiDung.mucDos[2].yeuCau = yc.vanDung;
    } else {
      noiDung.mucDos.forEach((md: any) => md.yeuCau = '');
    }
    
    setData(newData);
  };

  // Cập nhật số câu hỏi
  const handleUpdateQS = (cIdx: number, nIdx: number, mIdx: number, field: string, value: string) => {
    const newData = [...data];
    newData[cIdx].noiDungs[nIdx].mucDos[mIdx].qs[field] = value;
    setData(newData);
  };

  const handleUpdateYeuCau = (cIdx: number, nIdx: number, mIdx: number, value: string) => {
    const newData = [...data];
    newData[cIdx].noiDungs[nIdx].mucDos[mIdx].yeuCau = value;
    setData(newData);
  };

  const handleUpdateTenNoiDung = (cIdx: number, nIdx: number, value: string) => {
    const newData = [...data];
    newData[cIdx].noiDungs[nIdx].tenNoiDung = value;
    setData(newData);
  };

  const handleUpdateTenChuong = (cIdx: number, nIdx: number, value: string) => {
    const newData = [...data];
    newData[cIdx].tenChuong = value;
    setData(newData);
  };

  const calculateRowSpan = (chuong: any) => {
    return chuong.noiDungs.reduce((total: number, nd: any) => total + nd.mucDos.length, 0);
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-[#F8FAFC] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="max-w-4xl mx-auto text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-indigo-600 font-bold tracking-[0.2em] text-[10px] uppercase mb-3">Smarter Education Tools</p>
          <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight italic">Math Matrix <span className="text-indigo-600">Pro</span></h1>
          <div className="h-1 w-20 bg-indigo-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-500 text-base max-w-lg mx-auto leading-relaxed">
            Hệ thống chuyên dụng tối ưu hóa quy trình xây dựng ma trận và đặc tả đề thi theo chuẩn chương trình GDPT 2018.
          </p>
        </motion.div>
      </header>

      {/* Tabs */}
      <div className="flex justify-center space-x-2 mb-10">
        <button 
          onClick={() => setActiveTab('nhap-lieu')} 
          className={`px-6 py-3 rounded-full font-bold text-sm flex items-center transition-all duration-300 ${activeTab === 'nhap-lieu' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-105' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
        >
          <PenSquare className="w-4 h-4 mr-2" /> Nhập liệu & Cấu trúc
        </button>
        <button 
          onClick={() => setActiveTab('dac-ta')} 
          className={`px-6 py-3 rounded-full font-bold text-sm flex items-center transition-all duration-300 ${activeTab === 'dac-ta' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-105' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
        >
          <FileText className="w-4 h-4 mr-2" /> Bảng Đặc tả Đề
        </button>
        <button 
          onClick={() => setActiveTab('ma-tran')} 
          className={`px-6 py-3 rounded-full font-bold text-sm flex items-center transition-all duration-300 ${activeTab === 'ma-tran' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-105' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
        >
          <LayoutGrid className="w-4 h-4 mr-2" /> Ma trận Đề thi
        </button>
      </div>

      <main className="max-w-[1400px] mx-auto">
        <AnimatePresence mode="wait">
          {/* TAB 1: NHẬP LIỆU */}
          {activeTab === 'nhap-lieu' && (
            <motion.div 
              key="nhap-lieu"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Cấu trúc Ma trận</h2>
                  <p className="text-slate-500 text-sm">Thiết lập các chương, nội dung và phân bổ câu hỏi.</p>
                </div>
                <button 
                  onClick={themChuongMoi} 
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" /> Thêm Chương Mới
                </button>
              </div>
              
              {data.map((chuong, cIdx) => (
                <motion.div 
                  layout
                  key={`c-${cIdx}`} 
                  className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div className="flex-1 w-full">
                      <label className="block text-[10px] font-black text-indigo-600 mb-2 uppercase tracking-widest">Chương / Chủ đề {cIdx + 1}</label>
                      <div className="flex gap-3">
                        {editingChapter === cIdx ? (
                          <input 
                            className="flex-1 p-4 border-2 border-indigo-200 rounded-2xl focus:border-indigo-500 outline-none bg-white font-bold text-slate-800 transition-all"
                            value={chuong.tenChuong}
                            onChange={(e) => handleUpdateTenChuong(cIdx, 0, e.target.value)}
                            placeholder="Nhập tên chương / chủ đề tùy chỉnh..."
                            autoFocus
                          />
                        ) : (
                          <select 
                            className="flex-1 p-4 border-2 border-slate-100 rounded-2xl focus:border-indigo-500 outline-none bg-slate-50 font-bold text-slate-800 transition-all"
                            value={chuong.tenChuong}
                            onChange={(e) => {
                              const newData = [...data];
                              newData[cIdx].tenChuong = e.target.value;
                              newData[cIdx].noiDungs = [{ tenNoiDung: '', soTiet: 5, mucDos: defaultLevels() }];
                              setData(newData);
                            }}
                          >
                            <option value="">-- Chọn Chương / Chủ đề --</option>
                            {Object.keys(curriculumData).map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        )}
                        <button 
                          onClick={() => setEditingChapter(editingChapter === cIdx ? null : cIdx)}
                          className={`p-4 rounded-2xl transition-colors border-2 ${editingChapter === cIdx ? 'bg-indigo-100 text-indigo-600 border-indigo-200' : 'text-slate-400 hover:bg-indigo-50 hover:border-indigo-100'}`}
                          title="Sửa tên chương"
                        >
                          {editingChapter === cIdx ? <X className="w-5 h-5" /> : <Edit3 className="w-5 h-5" />}
                        </button>
                        <button 
                          onClick={() => xoaChuong(cIdx)}
                          className="p-4 text-rose-500 hover:bg-rose-50 rounded-2xl transition-colors border-2 border-transparent hover:border-rose-100"
                          title="Xóa chương"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {chuong.tenChuong && chuong.noiDungs.map((nd: any, nIdx: number) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={`n-${nIdx}`} 
                        className="ml-0 md:ml-10 mt-6 p-6 bg-slate-50/50 rounded-3xl border border-slate-100 relative"
                      >
                        <div className="flex flex-col md:flex-row gap-6 items-start">
                            <div className="flex-1 w-full flex gap-4">
                              <div className="flex-1">
                                <div className="flex justify-between items-center mb-3">
                                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Nội dung kiến thức {nIdx + 1}</label>
                                  <div className="flex gap-2">
                                    <button 
                                      onClick={() => setEditingContent(editingContent?.cIdx === cIdx && editingContent?.nIdx === nIdx ? null : { cIdx, nIdx })}
                                      className={`p-1.5 rounded-lg transition-colors ${editingContent?.cIdx === cIdx && editingContent?.nIdx === nIdx ? 'bg-indigo-100 text-indigo-600' : 'text-slate-400 hover:text-indigo-500 hover:bg-indigo-50'}`}
                                      title="Sửa tên nội dung"
                                    >
                                      {editingContent?.cIdx === cIdx && editingContent?.nIdx === nIdx ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
                                    </button>
                                    <button 
                                      onClick={() => xoaNoiDung(cIdx, nIdx)}
                                      className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                      title="Xóa nội dung"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                                
                                {editingContent?.cIdx === cIdx && editingContent?.nIdx === nIdx ? (
                                  <input 
                                    className="w-full p-3 border-2 border-indigo-200 rounded-xl focus:border-indigo-500 outline-none bg-white shadow-sm font-semibold text-slate-700 transition-all"
                                    value={nd.tenNoiDung}
                                    onChange={(e) => handleUpdateTenNoiDung(cIdx, nIdx, e.target.value)}
                                    placeholder="Nhập tên nội dung tùy chỉnh..."
                                    autoFocus
                                  />
                                ) : (
                                  <select 
                                    className="w-full p-3 border-2 border-white rounded-xl focus:border-indigo-500 outline-none bg-white shadow-sm font-semibold text-slate-700 transition-all"
                                    value={nd.tenNoiDung}
                                    onChange={(e) => handleChonNoiDung(cIdx, nIdx, e.target.value)}
                                  >
                                    <option value="">-- Chọn Nội dung cụ thể --</option>
                                    {Object.keys(curriculumData[chuong.tenChuong] || {}).map(n => <option key={n} value={n}>{n}</option>)}
                                  </select>
                                )}
                              </div>
                              <div className="w-32">
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 text-center">Số tiết</label>
                                <input 
                                  type="number"
                                  className="w-full p-3 border-2 border-white rounded-xl focus:border-indigo-500 outline-none bg-white shadow-sm font-bold text-center text-slate-700"
                                  value={nd.soTiet}
                                  onChange={(e) => {
                                    const newData = [...data];
                                    newData[cIdx].noiDungs[nIdx].soTiet = parseInt(e.target.value) || 0;
                                    setData(newData);
                                  }}
                                />
                              </div>
                            </div>
                        </div>

                        {nd.tenNoiDung && (
                          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {nd.mucDos.map((md: any, mIdx: number) => (
                              <div key={`m-${mIdx}`} className={`p-5 rounded-2xl border-2 ${md.borderColor} ${md.bgColor} transition-all hover:shadow-md`}>
                                <div className="flex items-center mb-4">
                                  <div className={`w-2 h-2 rounded-full mr-2 ${md.color.replace('text', 'bg')}`}></div>
                                  <p className={`font-black text-xs uppercase tracking-wider ${md.color}`}>{md.tenMucDo}</p>
                                </div>
                                <div className="space-y-4">
                                  <div className="group">
                                    <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Yêu cầu cần đạt (Sửa nội dung)</label>
                                    <textarea 
                                      className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-[10px] focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none leading-relaxed"
                                      rows={4}
                                      value={md.yeuCau}
                                      onChange={e => handleUpdateYeuCau(cIdx, nIdx, mIdx, e.target.value)}
                                      placeholder="Nhập yêu cầu cần đạt..."
                                    />
                                  </div>
                                  <div className="grid grid-cols-1 gap-3 pt-2 border-t border-slate-200/50">
                                    <div className="group">
                                      <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Nhiều lựa chọn</label>
                                      <input 
                                        placeholder="VD: Câu 1, 2..." 
                                        className="w-full p-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={md.qs.nlc} 
                                        onChange={e => handleUpdateQS(cIdx, nIdx, mIdx, 'nlc', e.target.value)}
                                      />
                                    </div>
                                    <div className="group">
                                      <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Đúng - Sai (ý)</label>
                                      <input 
                                        placeholder="VD: Câu 1a, 1b..." 
                                        className="w-full p-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={md.qs.ds} 
                                        onChange={e => handleUpdateQS(cIdx, nIdx, mIdx, 'ds', e.target.value)}
                                      />
                                    </div>
                                    <div className="group">
                                      <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Trả lời ngắn</label>
                                      <input 
                                        placeholder="VD: Câu 1..." 
                                        className="w-full p-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={md.qs.tln} 
                                        onChange={e => handleUpdateQS(cIdx, nIdx, mIdx, 'tln', e.target.value)}
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {chuong.tenChuong && (
                    <button 
                      onClick={() => themNoiDung(cIdx)} 
                      className="mt-8 ml-0 md:ml-10 px-6 py-3 border-2 border-dashed border-slate-200 text-slate-500 font-bold text-xs rounded-2xl hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all flex items-center group"
                    >
                      <Plus className="w-3 h-3 mr-2 group-hover:rotate-90 transition-transform" /> Thêm nội dung kiến thức khác
                    </button>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* TAB 2: BẢNG ĐẶC TẢ */}
          {activeTab === 'dac-ta' && (
            <motion.div 
              key="dac-ta"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Bảng Đặc tả Đề thi</h2>
                  <p className="text-slate-500 text-sm mt-1">Chi tiết yêu cầu cần đạt và cấu trúc phân bổ câu hỏi.</p>
                </div>
                <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all flex items-center shadow-lg shadow-slate-200">
                  <Download className="w-4 h-4 mr-2" /> Xuất bản (PDF/Excel)
                </button>
              </div>

              <div className="overflow-x-auto -mx-8 px-8">
                <table className="w-full border-collapse text-sm min-w-[1000px]">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="border border-slate-800 p-4 w-12 text-[10px] uppercase font-black" rowSpan={3}>TT</th>
                      <th className="border border-slate-800 p-4 w-56 text-[10px] uppercase font-black" rowSpan={3}>Chương / Chủ đề</th>
                      <th className="border border-slate-800 p-4 w-48 text-[10px] uppercase font-black" rowSpan={3}>Nội dung</th>
                      <th className="border border-slate-800 p-4 w-32 text-[10px] uppercase font-black" rowSpan={3}>Mức độ</th>
                      <th className="border border-slate-800 p-4 text-[10px] uppercase font-black" rowSpan={3}>Yêu cầu cần đạt</th>
                      <th className="border border-slate-800 p-2 text-[10px] uppercase font-black" colSpan={9}>Số câu hỏi theo định dạng</th>
                    </tr>
                    <tr className="bg-slate-800 text-slate-300">
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold" colSpan={3}>Nhiều lựa chọn</th>
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold" colSpan={3}>Đúng - Sai (ý)</th>
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold" colSpan={3}>Trả lời ngắn</th>
                    </tr>
                    <tr className="bg-slate-100 text-slate-500">
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Biết</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Hiểu</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">VD</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Biết</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Hiểu</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">VD</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Biết</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Hiểu</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">VD</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    {data.map((chuong, cIdx) => (
                      chuong.tenChuong && chuong.noiDungs.map((nd: any, nIdx: number) => (
                        nd.tenNoiDung && nd.mucDos.map((md: any, mIdx: number) => (
                          <tr key={`row-${cIdx}-${nIdx}-${mIdx}`} className="hover:bg-indigo-50/30 transition-colors group">
                            {nIdx === 0 && mIdx === 0 && (
                              <td className="border border-slate-200 p-4 font-black text-center bg-slate-50" rowSpan={calculateRowSpan(chuong)}>{cIdx + 1}</td>
                            )}
                            {nIdx === 0 && mIdx === 0 && (
                              <td className="border border-slate-200 p-4 font-black text-slate-900 bg-slate-50" rowSpan={calculateRowSpan(chuong)}>{chuong.tenChuong}</td>
                            )}
                            {mIdx === 0 && (
                              <td className="border border-slate-200 p-4 font-bold text-indigo-600" rowSpan={nd.mucDos.length}>{nd.tenNoiDung}</td>
                            )}
                            <td className={`border border-slate-200 p-4 text-[11px] font-black text-center uppercase tracking-tighter ${md.color}`}>
                              {md.tenMucDo}
                            </td>
                            <td className="border border-slate-200 p-0 relative group/cell">
                              <textarea 
                                className="w-full min-h-[100px] p-4 bg-transparent border-none outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none text-[11px] leading-relaxed text-justify text-slate-600 transition-all"
                                value={md.yeuCau}
                                onChange={e => handleUpdateYeuCau(cIdx, nIdx, mIdx, e.target.value)}
                                placeholder="..."
                              />
                              <div className="absolute top-2 right-2 opacity-0 group-hover/cell:opacity-100 transition-opacity pointer-events-none">
                                <Edit3 className="w-3 h-3 text-indigo-300" />
                              </div>
                            </td>
                            {/* Multiple Choice */}
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 0 ? md.qs.nlc : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 1 ? md.qs.nlc : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 2 ? md.qs.nlc : ''}</td>
                            {/* Đúng Sai */}
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 0 ? md.qs.ds : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 1 ? md.qs.ds : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 2 ? md.qs.ds : ''}</td>
                            {/* Trả lời ngắn */}
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 0 ? md.qs.tln : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 1 ? md.qs.tln : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 2 ? md.qs.tln : ''}</td>
                          </tr>
                        ))
                      ))
                    ))}
                    {data.every(c => !c.tenChuong) && (
                      <tr>
                        <td colSpan={14} className="text-center p-20">
                          <div className="flex flex-col items-center justify-center text-slate-300">
                            <FileText className="w-16 h-16 mb-4 opacity-20" />
                            <p className="italic font-medium">Chưa có dữ liệu. Vui lòng thiết lập cấu trúc tại tab Nhập liệu.</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* TAB 3: MA TRẬN ĐỀ THI TỔNG HỢP */}
          {activeTab === 'ma-tran' && (
            <motion.div 
              key="ma-tran"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-2xl overflow-hidden relative"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
                    <LayoutGrid className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">Ma trận Đề thi Tổng hợp</h2>
                    <p className="text-slate-500 text-sm mt-1">Thống kê định lượng và phân bổ câu hỏi theo chuẩn GDPT 2018.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => {
                      const totalPeriods = data.reduce((acc, chuong) => {
                         if (!chuong.tenChuong) return acc;
                         return acc + chuong.noiDungs.reduce((s: number, nd: any) => s + (nd.soTiet || 0), 0);
                      }, 0);
                      
                      if (totalPeriods === 0) {
                        alert('Vui lòng nhập số tiết cho các mục nội dung tại TAB 1.');
                        return;
                      }

                      const newData = JSON.parse(JSON.stringify(data));
                      let nlcCounter = 1;
                      let dsCounter = 1;
                      let tlnCounter = 1;

                      // Level ratio: NB 40%, TH 30%, VD 20%, VDC 10%
                      const levelWeights = [0.4, 0.3, 0.2, 0.1];

                      newData.forEach((chuong: any) => {
                        if (!chuong.tenChuong) return;
                        chuong.noiDungs.forEach((nd: any) => {
                          const ratio = nd.soTiet / totalPeriods;
                          
                          // Phân bổ NLC
                          const nlcForNd = Math.round(config.nlc * ratio);
                          let nlcDistributed = 0;
                          nd.mucDos.forEach((md: any, mIdx: number) => {
                             const n = mIdx < 3 ? Math.round(nlcForNd * levelWeights[mIdx]) : nlcForNd - nlcDistributed;
                             if (n > 0) {
                               const qs = Array.from({length: n}, () => (nlcCounter++).toString()).join(', ');
                               md.qs.nlc = qs;
                               nlcDistributed += n;
                             } else md.qs.nlc = '';
                          });

                          // Phân bổ ĐÚNG SAI
                          const dsForNd = Math.round(config.ds * ratio);
                          let dsDistributed = 0;
                          nd.mucDos.forEach((md: any, mIdx: number) => {
                             const n = mIdx < 3 ? Math.round(dsForNd * levelWeights[mIdx]) : dsForNd - dsDistributed;
                             if (n > 0) {
                               const qs = Array.from({length: n}, () => {
                                 const num = dsCounter++;
                                 return `${num}a, ${num}b, ${num}c, ${num}d`;
                               }).join(', ');
                               md.qs.ds = qs;
                               dsDistributed += n;
                             } else md.qs.ds = '';
                          });

                          // Phân bổ TLN
                          const tlnForNd = Math.round(config.tln * ratio);
                          let tlnDistributed = 0;
                          nd.mucDos.forEach((md: any, mIdx: number) => {
                             const n = mIdx < 3 ? Math.round(tlnForNd * levelWeights[mIdx]) : tlnForNd - tlnDistributed;
                             if (n > 0) {
                               const qs = Array.from({length: n}, () => (tlnCounter++).toString()).join(', ');
                               md.qs.tln = qs;
                               tlnDistributed += n;
                             } else md.qs.tln = '';
                          });
                        });
                      });
                      setData(newData);
                    }}
                    className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-slate-800 transition-all flex items-center shadow-xl shadow-slate-100"
                  >
                    <Plus className="w-5 h-5 mr-2" /> Tự động Phân bổ Câu hỏi
                  </button>
                  <button className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm hover:bg-indigo-700 transition-all flex items-center shadow-xl shadow-indigo-100 group">
                    <Download className="w-5 h-5 mr-2 group-hover:-translate-y-1 transition-transform" /> Tải về Bản PDF
                  </button>
                </div>
              </div>

              {/* Exam Structure Config */}
              <div className="bg-slate-50 p-6 rounded-3xl mb-8 border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Tổng Trắc nghiệm (Câu)</label>
                  <input 
                    type="number"
                    className="w-full p-3 bg-white border-2 border-transparent focus:border-indigo-500 rounded-xl outline-none font-bold text-slate-700 transition-all"
                    value={config.nlc}
                    onChange={(e) => setConfig({...config, nlc: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Tổng Đúng-Sai (Câu)</label>
                  <input 
                    type="number"
                    className="w-full p-3 bg-white border-2 border-transparent focus:border-indigo-500 rounded-xl outline-none font-bold text-slate-700 transition-all"
                    value={config.ds}
                    onChange={(e) => setConfig({...config, ds: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Tổng Trả lời ngắn (Câu)</label>
                  <input 
                    type="number"
                    className="w-full p-3 bg-white border-2 border-transparent focus:border-indigo-500 rounded-xl outline-none font-bold text-slate-700 transition-all"
                    value={config.tln}
                    onChange={(e) => setConfig({...config, tln: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm mb-12">
                <table className="w-full border-collapse text-xs min-w-[1200px]">
                  <thead>
                    <tr className="bg-[#0F172A] text-white">
                      <th className="border border-slate-700 p-4 w-12 text-[10px] uppercase font-black" rowSpan={3}>TT</th>
                      <th className="border border-slate-700 p-4 w-64 text-[10px] uppercase font-black" rowSpan={3}>Chủ đề / Chương</th>
                      <th className="border border-slate-700 p-2 text-[10px] uppercase font-black text-center" colSpan={12}>Số câu hỏi theo cấp độ tư duy</th>
                      <th className="border border-slate-700 p-4 w-24 text-[10px] uppercase font-black" rowSpan={3}>Tổng số câu</th>
                      <th className="border border-slate-700 p-4 w-24 text-[10px] uppercase font-black" rowSpan={3}>Tỉ lệ (%)</th>
                    </tr>
                    <tr className="bg-[#1E293B] text-slate-300">
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold text-center" colSpan={4}>Nhiều lựa chọn</th>
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold text-center" colSpan={4}>Đúng - Sai (ý)</th>
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold text-center" colSpan={4}>Trả lời ngắn</th>
                    </tr>
                    <tr className="bg-[#F8FAFC] text-indigo-600">
                      {[1, 2, 3].map(() => (
                        <React.Fragment key={Math.random()}>
                          <th className="border border-slate-200 p-2 w-12 text-[9px] font-black text-center">NB</th>
                          <th className="border border-slate-200 p-2 w-12 text-[9px] font-black text-center">TH</th>
                          <th className="border border-slate-200 p-2 w-12 text-[9px] font-black text-center">VD</th>
                          <th className="border border-slate-200 p-2 w-12 text-[9px] font-black text-center">VDC</th>
                        </React.Fragment>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((chuong, cIdx) => {
                      if (!chuong.tenChuong) return null;
                      
                      const getCount = (type: 'nlc' | 'ds' | 'tln', mIdx: number) => {
                        return chuong.noiDungs.reduce((acc: number, nd: any) => {
                          const val = nd.mucDos[mIdx]?.qs[type] || '';
                          const numbers = val.match(/\d+/g);
                          return acc + (numbers ? numbers.length : 0);
                        }, 0);
                      };

                      const results = {
                        nlc: [0, 1, 2, 3].map(i => getCount('nlc', i)),
                        ds: [0, 1, 2, 3].map(i => getCount('ds', i)),
                        tln: [0, 1, 2, 3].map(i => getCount('tln', i))
                      };

                      const totalChuong = [...results.nlc, ...results.ds, ...results.tln].reduce((a, b) => a + b, 0);
                      const grandTotal = data.reduce((acc, c) => {
                         if (!c.tenChuong) return acc;
                         const cResults = [0,1,2,3].flatMap(i => {
                            const n = c.noiDungs.reduce((sum: number, nd: any) => {
                               const v1 = nd.mucDos[i]?.qs.nlc.match(/\d+/g)?.length || 0;
                               const v2 = nd.mucDos[i]?.qs.ds.match(/\d+/g)?.length || 0;
                               const v3 = nd.mucDos[i]?.qs.tln.match(/\d+/g)?.length || 0;
                               return sum + v1 + v2 + v3;
                            }, 0);
                            return n;
                         });
                         return acc + cResults.reduce((a,b) => a+b,0);
                      }, 0);

                      const percent = grandTotal > 0 ? ((totalChuong / grandTotal) * 100).toFixed(0) : '0';

                      return (
                        <tr key={`mt-${cIdx}`} className="hover:bg-slate-50 transition-colors font-bold text-slate-700">
                          <td className="border border-slate-200 p-4 text-center">{cIdx + 1}</td>
                          <td className="border border-slate-200 p-4 text-slate-900">{chuong.tenChuong}</td>
                          {results.nlc.map((v, i) => <td key={`nlc-${i}`} className="border border-slate-200 p-2 text-center text-emerald-600">{v || '-'}</td>)}
                          {results.ds.map((v, i) => <td key={`ds-${i}`} className="border border-slate-200 p-2 text-center text-amber-600">{v || '-'}</td>)}
                          {results.tln.map((v, i) => <td key={`tln-${i}`} className="border border-slate-200 p-2 text-center text-rose-600">{v || '-'}</td>)}
                          <td className="border border-slate-200 p-4 text-center text-slate-900 text-lg font-black">{totalChuong}</td>
                          <td className="border border-slate-200 p-4 text-center text-indigo-600 font-black">{percent}%</td>
                        </tr>
                      );
                    })}
                    {/* TỔNG CỘNG ROW */}
                    <tr className="bg-[#0F172A] text-white font-black uppercase text-[10px]">
                      <td colSpan={2} className="p-4 border border-slate-800">Tổng cộng</td>
                      {[0, 1, 2, 3].map(i => (
                        <td key={`total-nlc-${i}`} className="p-2 border border-slate-800 text-center">
                          {data.reduce((acc, c) => acc + (c.tenChuong ? c.noiDungs.reduce((sum: number, nd: any) => sum + (nd.mucDos[i]?.qs.nlc.match(/\d+/g)?.length || 0), 0) : 0), 0)}
                        </td>
                      ))}
                      {[0, 1, 2, 3].map(i => (
                        <td key={`total-ds-${i}`} className="p-2 border border-slate-800 text-center">
                          {data.reduce((acc, c) => acc + (c.tenChuong ? c.noiDungs.reduce((sum: number, nd: any) => sum + (nd.mucDos[i]?.qs.ds.match(/\d+/g)?.length || 0), 0) : 0), 0)}
                        </td>
                      ))}
                      {[0, 1, 2, 3].map(i => (
                        <td key={`total-tln-${i}`} className="p-2 border border-slate-800 text-center">
                          {data.reduce((acc, c) => acc + (c.tenChuong ? c.noiDungs.reduce((sum: number, nd: any) => sum + (nd.mucDos[i]?.qs.tln.match(/\d+/g)?.length || 0), 0) : 0), 0)}
                        </td>
                      ))}
                      <td className="p-4 border border-slate-800 text-center text-sm">
                        {data.reduce((acc, c) => acc + (c.tenChuong ? c.noiDungs.reduce((sum: number, nd: any) => {
                           return sum + [0,1,2,3].reduce((s, i) => s + (nd.mucDos[i]?.qs.nlc.match(/\d+/g)?.length || 0) + (nd.mucDos[i]?.qs.ds.match(/\d+/g)?.length || 0) + (nd.mucDos[i]?.qs.tln.match(/\d+/g)?.length || 0), 0);
                        }, 0) : 0), 0)} Câu
                      </td>
                      <td className="p-4 border border-slate-800 text-center text-sm">100%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: 'Mức độ Nhận biết', color: 'bg-emerald-50 text-emerald-700 border-emerald-100', mIdx: 0, defaultPct: 40 },
                  { label: 'Mức độ Thông hiểu', color: 'bg-amber-50 text-amber-700 border-amber-100', mIdx: 1, defaultPct: 30 },
                  { label: 'Mức độ Vận dụng', color: 'bg-rose-50 text-rose-700 border-rose-100', mIdx: 2, defaultPct: 20 },
                  { label: 'Tổng cộng toàn đề', color: 'bg-indigo-600 text-white border-indigo-500 shadow-xl shadow-indigo-100', mIdx: -1, isTotal: true }
                ].map((card) => {
                  let points = 0;
                  if (card.isTotal) {
                    points = 10;
                  } else {
                    // Logic tính điểm cơ bản (Giả sử tổng đề 10đ)
                    const totalQs = data.reduce((acc, c) => acc + (c.tenChuong ? c.noiDungs.reduce((sum: number, nd: any) => {
                       return sum + [0,1,2,3].reduce((s, i) => s + (nd.mucDos[i]?.qs.nlc.match(/\d+/g)?.length || 0) + (nd.mucDos[i]?.qs.ds.match(/\d+/g)?.length || 0) + (nd.mucDos[i]?.qs.tln.match(/\d+/g)?.length || 0), 0);
                    }, 0) : 0), 0);
                    
                    const levelQs = data.reduce((acc, c) => acc + (c.tenChuong ? c.noiDungs.reduce((sum: number, nd: any) => {
                       const i = card.mIdx;
                       const nlc = nd.mucDos[i]?.qs.nlc.match(/\d+/g)?.length || 0;
                       const ds = nd.mucDos[i]?.qs.ds.match(/\d+/g)?.length || 0;
                       const tln = nd.mucDos[i]?.qs.tln.match(/\d+/g)?.length || 0;
                       return sum + nlc + ds + tln;
                    }, 0) : 0), 0);
                    
                    points = totalQs > 0 ? (levelQs / totalQs) * 10 : card.defaultPct / 10;
                  }

                  return (
                    <div key={card.label} className={`p-6 rounded-3xl border-2 ${card.color} flex flex-col items-center justify-center text-center transition-all hover:scale-105`}>
                      <p className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-80">{card.label}</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black tracking-tighter">
                          {card.isTotal ? '10.0' : (points * 10).toFixed(0)}
                        </span>
                        <span className="text-sm font-bold opacity-60">{card.isTotal ? 'điểm' : '% điểm'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-4xl mx-auto mt-20 text-center pb-12 border-t border-slate-200 pt-8">
        <p className="text-slate-400 text-[10px] uppercase font-black tracking-[0.3em]">Math Matrix Pro &copy; 2026</p>
        <p className="text-slate-400 text-[10px] mt-2 italic">Dành cho giáo viên tối ưu hóa quy trình kiểm tra đánh giá</p>
      </footer>
    </div>
  );
}
