import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TEMA } from './themes';

// Kunci penyimpanan lokal di perangkat.
const KUNCI = 'daftar-tugas';
const KUNCI_TEMA = 'tema-aplikasi';

const FILTER_OPTIONS = [
  { key: 'semua', label: 'Semua' },
  { key: 'belum', label: 'Belum selesai' },
  { key: 'selesai', label: 'Selesai' },
];

export default function App() {
  const [teks, setTeks] = useState('');         // isi kolom input
  const [tugas, setTugas] = useState([]);       // daftar tugas (list of dict)
  const [siap, setSiap] = useState(false);      // penanda: data lama sudah selesai dimuat
  const [modeTema, setModeTema] = useState('dark'); // 'dark' (astronot) | 'light' (fairy)
  const [filter, setFilter] = useState('semua'); // filter aktif: semua | belum | selesai
  const [editId, setEditId] = useState(null);   // id tugas yang sedang diedit
  const [editTeks, setEditTeks] = useState(''); // teks sementara saat mengedit judul

  const tema = TEMA[modeTema];

  // 1) Muat data tugas dan tema tersimpan saat aplikasi pertama dibuka.
  useEffect(() => {
    async function muat() {
      try {
        const [dataTugas, temaTersimpan] = await Promise.all([
          AsyncStorage.getItem(KUNCI),
          AsyncStorage.getItem(KUNCI_TEMA),
        ]);
        if (dataTugas) setTugas(JSON.parse(dataTugas));
        if (temaTersimpan === 'dark' || temaTersimpan === 'light') {
          setModeTema(temaTersimpan);
        }
      } catch (e) {
        console.log('Gagal memuat data', e);
      }
      setSiap(true);
    }
    muat();
  }, []);

  // 2) Simpan daftar tugas setiap kali berubah.
  useEffect(() => {
    if (!siap) return;
    AsyncStorage.setItem(KUNCI, JSON.stringify(tugas)).catch((e) =>
      console.log('Gagal menyimpan data', e)
    );
  }, [tugas, siap]);

  // 3) Simpan pilihan tema setiap kali pengguna berpindah mode.
  function gantiTema(modeBaru) {
    setModeTema(modeBaru);
    AsyncStorage.setItem(KUNCI_TEMA, modeBaru).catch((e) =>
      console.log('Gagal menyimpan tema', e)
    );
  }

  function tambah() {
    const bersih = teks.trim();
    if (bersih === '') return;
    const baru = { id: Date.now().toString(), judul: bersih, selesai: false };
    setTugas([baru, ...tugas]);
    setTeks('');
  }

  function centang(id) {
    setTugas(tugas.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t)));
  }

  function hapus(item) {
    Alert.alert('Hapus Tugas', `Yakin ingin menghapus "${item.judul}"?`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => {
          setTugas((prev) => prev.filter((t) => t.id !== item.id));
          if (editId === item.id) batalEdit();
        },
      },
    ]);
  }

  function hapusSelesai() {
    const jumlahSelesai = tugas.filter((t) => t.selesai).length;
    if (jumlahSelesai === 0) return;

    Alert.alert('Hapus yang Selesai', `Hapus ${jumlahSelesai} tugas yang sudah selesai?`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => {
          const sedangDiedit = tugas.find((t) => t.id === editId);
          if (sedangDiedit?.selesai) batalEdit();
          setTugas((prev) => prev.filter((t) => !t.selesai));
        },
      },
    ]);
  }

  function mulaiEdit(item) {
    setEditId(item.id);
    setEditTeks(item.judul);
  }

  function simpanEdit() {
    const bersih = editTeks.trim();
    if (bersih === '') {
      Alert.alert('Judul Kosong', 'Judul tugas tidak boleh kosong.');
      return;
    }
    setTugas((prev) => prev.map((t) => (t.id === editId ? { ...t, judul: bersih } : t)));
    batalEdit();
  }

  function batalEdit() {
    setEditId(null);
    setEditTeks('');
  }

  const sisa = tugas.filter((t) => !t.selesai).length;
  const jumlahSelesai = tugas.length - sisa;

  const daftarTampil = tugas.filter((t) => {
    if (filter === 'belum') return !t.selesai;
    if (filter === 'selesai') return t.selesai;
    return true;
  });

  return (
    <ImageBackground source={tema.bgImage} style={styles.latar} resizeMode="cover">
      <View style={[styles.overlay, { backgroundColor: tema.overlay }]}>
        <StatusBar style={tema.statusBar} />

        {/* Pengalih Tema: Dark (Astronot Futuristik) vs Light (Fairy Anime) */}
        <View
          style={[
            styles.pengalihTema,
            { backgroundColor: tema.switcherBg, borderColor: tema.switcherBorder },
          ]}
        >
          {['dark', 'light'].map((mode) => {
            const opsi = TEMA[mode];
            const aktif = modeTema === mode;
            return (
              <TouchableOpacity
                key={mode}
                style={[
                  styles.tombolTema,
                  aktif && { backgroundColor: tema.switcherActiveBg },
                ]}
                onPress={() => gantiTema(mode)}
              >
                <Text
                  style={[
                    styles.teksTombolTema,
                    { color: aktif ? tema.switcherActiveText : tema.switcherInactiveText },
                  ]}
                >
                  {opsi.ikon} {opsi.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Kartu Header dengan Ilustrasi Kartun Astronot / Fairy */}
        <View
          style={[
            styles.headerKartu,
            {
              backgroundColor: tema.headerBg,
              borderColor: tema.headerBorder,
              borderRadius: tema.cardRadius,
            },
          ]}
        >
          <Image
            source={tema.mascotImage}
            style={[styles.gambarKartun, { borderColor: tema.mascotBorder }]}
            resizeMode="cover"
          />
          <View style={styles.headerTeks}>
            <View style={[styles.lencana, { backgroundColor: tema.badgeBg }]}>
              <Text style={[styles.teksLencana, { color: tema.badgeText }]}>
                {tema.ikon} {tema.lencana}
              </Text>
            </View>
            <Text style={[styles.judul, { color: tema.titleColor }]}>Daftar Tugas</Text>
            <Text style={[styles.info, { color: tema.infoColor }]}>
              {sisa} belum selesai · Ketuk lama untuk edit
            </Text>
          </View>
        </View>

        {/* Kolom Tambah Tugas */}
        <View style={styles.baris}>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: tema.inputBg,
                borderColor: tema.inputBorder,
                color: tema.inputText,
                borderRadius: tema.inputRadius,
              },
            ]}
            value={teks}
            onChangeText={setTeks}
            placeholder={
              modeTema === 'dark' ? 'Tulis misi baru...' : 'Tulis tugas ajaib hari ini...'
            }
            placeholderTextColor={tema.placeholder}
            onSubmitEditing={tambah}
          />
          <TouchableOpacity
            style={[
              styles.tombolTambah,
              { backgroundColor: tema.primaryBg, borderRadius: tema.inputRadius },
            ]}
            onPress={tambah}
          >
            <Text style={[styles.teksTambah, { color: tema.primaryText }]}>Tambah</Text>
          </TouchableOpacity>
        </View>

        {/* Tombol Filter */}
        <View style={styles.filterBaris}>
          {FILTER_OPTIONS.map((opt) => {
            const aktif = filter === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                style={[
                  styles.tombolFilter,
                  {
                    backgroundColor: aktif ? tema.filterActiveBg : tema.filterBg,
                    borderColor: aktif ? tema.filterActiveBorder : tema.filterBorder,
                  },
                ]}
                onPress={() => setFilter(opt.key)}
              >
                <Text
                  style={[
                    styles.teksFilter,
                    { color: aktif ? tema.filterActiveText : tema.filterText },
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Tombol Hapus yang Selesai */}
        <View style={styles.aksiBaris}>
          <TouchableOpacity
            style={[
              styles.tombolHapusSelesai,
              {
                backgroundColor: jumlahSelesai === 0 ? tema.disabledBg : tema.dangerBg,
                borderColor: jumlahSelesai === 0 ? 'transparent' : tema.dangerBorder,
              },
            ]}
            onPress={hapusSelesai}
            disabled={jumlahSelesai === 0}
          >
            <Text
              style={[
                styles.teksHapusSelesai,
                { color: jumlahSelesai === 0 ? tema.disabledText : tema.dangerText },
              ]}
            >
              Hapus yang selesai
            </Text>
          </TouchableOpacity>
        </View>

        {/* Daftar Tugas */}
        <FlatList
          data={daftarTampil}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.kontenList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View
              style={[
                styles.kotakKosong,
                {
                  backgroundColor: tema.emptyBg,
                  borderColor: tema.cardBorder,
                  borderRadius: tema.cardRadius,
                },
              ]}
            >
              <Text style={[styles.kosong, { color: tema.emptyText }]}>
                {tugas.length === 0
                  ? modeTema === 'dark'
                    ? 'Belum ada misi. Tambahkan misi pertamamu!'
                    : 'Belum ada tugas. Yuk tulis tugas pertamamu!'
                  : 'Tidak ada tugas pada filter ini.'}
              </Text>
            </View>
          }
          renderItem={({ item }) => {
            const sedangEdit = editId === item.id;
            return (
              <View
                style={[
                  styles.item,
                  {
                    backgroundColor: tema.cardBg,
                    borderColor: tema.cardBorder,
                    borderRadius: tema.cardRadius,
                  },
                ]}
              >
                {sedangEdit ? (
                  <View style={styles.editBaris}>
                    <TextInput
                      style={[
                        styles.editInput,
                        { borderColor: tema.editBorder, color: tema.cardText },
                      ]}
                      value={editTeks}
                      onChangeText={setEditTeks}
                      onSubmitEditing={simpanEdit}
                      autoFocus
                      returnKeyType="done"
                    />
                    <TouchableOpacity onPress={simpanEdit}>
                      <Text style={[styles.simpan, { color: tema.saveText }]}>Simpan</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={batalEdit}>
                      <Text style={[styles.batal, { color: tema.cancelText }]}>Batal</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <>
                    <TouchableOpacity
                      style={styles.itemTeks}
                      onPress={() => centang(item.id)}
                      onLongPress={() => mulaiEdit(item)}
                    >
                      <Text
                        style={[
                          styles.judulItem,
                          { color: item.selesai ? tema.doneText : tema.cardText },
                          item.selesai && styles.selesai,
                        ]}
                      >
                        <Text style={{ color: item.selesai ? tema.checkIcon : tema.uncheckIcon }}>
                          {item.selesai ? '✓ ' : '○ '}
                        </Text>
                        {item.judul}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => hapus(item)}>
                      <Text style={[styles.hapus, { color: tema.dangerText }]}>Hapus</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            );
          }}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  latar: { flex: 1 },
  overlay: { flex: 1, paddingHorizontal: 20, paddingTop: 56 },
  pengalihTema: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    borderWidth: 1,
    borderRadius: 999,
    padding: 4,
    marginBottom: 12,
    gap: 4,
  },
  tombolTema: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  teksTombolTema: { fontSize: 13, fontWeight: '700' },
  headerKartu: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    padding: 14,
    marginBottom: 14,
    gap: 14,
  },
  gambarKartun: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2.5,
  },
  headerTeks: { flex: 1 },
  lencana: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 4,
  },
  teksLencana: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  judul: { fontSize: 24, fontWeight: '800' },
  info: { fontSize: 12.5, fontWeight: '600', marginTop: 2 },
  baris: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  input: {
    flex: 1,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15.5,
  },
  tombolTambah: { paddingHorizontal: 18, justifyContent: 'center' },
  teksTambah: { fontWeight: '700', fontSize: 14.5 },
  filterBaris: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  tombolFilter: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  teksFilter: { fontSize: 13, fontWeight: '700' },
  aksiBaris: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 12 },
  tombolHapusSelesai: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
  },
  teksHapusSelesai: { fontSize: 12.5, fontWeight: '700' },
  kontenList: { paddingBottom: 140 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.2,
    padding: 14,
    marginBottom: 8,
  },
  itemTeks: { flex: 1 },
  judulItem: { fontSize: 16, fontWeight: '500' },
  selesai: { textDecorationLine: 'line-through' },
  hapus: { fontWeight: '700', marginLeft: 12 },
  editBaris: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  editInput: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 16,
  },
  simpan: { fontWeight: '700' },
  batal: { fontWeight: '600' },
  kotakKosong: {
    borderWidth: 1.2,
    padding: 20,
    marginTop: 12,
    alignItems: 'center',
  },
  kosong: { textAlign: 'center', fontWeight: '600', fontSize: 14.5 },
});
