import React from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import useSWR,{useSWRConfig} from 'swr'

const fetcher = async()=>{
    const response = await axios.get('http://localhost:4000/siswa',
        {
            headers:{Accept:'application/json'}
        }
    )
    return response.data
}

const DaftarSiswa = () => {
    const {mutate} = useSWRConfig();
    const {data,error} = useSWR('http://localhost:4000/siswa', fetcher);
    if (error) return <h1>Gagal memuat data!</h1>;
    if (!data) return <h1>Loading...</h1>;

    const deleteSiswa = async(id)=>{
        if (window.confirm('Apakah anda yakin ingin menghapus data ini?'))
        {
            await axios.delete(`http://localhost:4000/siswa/${id}`)
            mutate ('http://localhost:4000/siswa')
        }
    }

  return (
    <div>
        <div>Daftar Siswa</div>
        <div>
            <div>
                <Link to='/tambah'>Tambah Siswa</Link>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Kode Siswa</th>
                        <th>Nama Siswa</th>
                        <th>Alamat</th>
                        <th>Tanggal Lahir</th>
                        <th>Jurusan</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {data && data.map((siswa,idx)=>(
                        <tr key={siswa.id}>
                            <td>{idx+1}</td>
                            <td>{siswa.kode}</td>
                            <td>{siswa.nama}</td>
                            <td>{siswa.alamat}</td>
                            <td>{siswa.tgl_lahir}</td>
                            <td>{siswa.jurusan}</td>
                            <td>
                                <Link to={`/edit/${siswa.id}`}>
                                    Edit
                                </Link>
                                <button onClick={()=>deleteSiswa(siswa.id)}>
                                    Hapus
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default DaftarSiswa